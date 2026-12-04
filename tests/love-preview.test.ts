/* eslint-disable test/no-import-node-test -- Use Node's built-in runner without adding a test framework. */
import assert from 'node:assert/strict'
import test from 'node:test'
import sharp from 'sharp'

async function readSilhouettes(file: string) {
	// Compare opaque character pixels. The soft ground shadow varies with the pose.
	const { data, info } = await sharp(file, { animated: true })
		.resize({ width: 96 })
		.ensureAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true })
	const height = info.pageHeight ?? info.height
	const frames = []
	for (let frame = 0; frame < info.height / height; frame++) {
		let left = info.width
		let top = height
		let right = -1
		let bottom = -1
		for (let y = 0; y < height; y++) {
			for (let x = 0; x < info.width; x++) {
				const pixel = ((frame * height + y) * info.width + x) * 4
				if (data[pixel + 3]! < 230)
					continue
				left = Math.min(left, x)
				top = Math.min(top, y)
				right = Math.max(right, x)
				bottom = Math.max(bottom, y)
			}
		}
		assert.ok(right > left && bottom > top, file)
		frames.push([left, top, right, bottom])
	}
	return frames
}

test('love journal idle loops keep the cover framing in every frame', async () => {
	for (const entry of ['stroll', 'portrait', 'high-five']) {
		const dir = `public/assets/love/${entry}`
		const [cover] = await readSilhouettes(`${dir}/cover.webp`)
		const frames = await readSilhouettes(`${dir}/idle.webp`)
		assert.ok(cover && frames.length > 1, entry)
		for (const [index, frame] of frames.entries()) {
			assert.ok(frame.every((edge, i) => Math.abs(edge - cover[i]!) <= 5), `${entry} frame ${index} changed framing: ${frame} (cover ${cover})`)
		}
	}
})

test('both walkers have matching shoe widths and separate feet in the front view', async () => {
	const { data, info: { width } } = await sharp('public/assets/love/stroll/cover.webp')
		.extractChannel('alpha')
		.raw()
		.toBuffer({ resolveWithObject: true })
	const top = Math.floor(data.findIndex(alpha => alpha >= 245) / width)
	const bottom = Math.floor(data.findLastIndex(alpha => alpha >= 245) / width)
	assert.ok(bottom > top)

	// Project both pairs onto the horizontal axis to compare their stance.
	const columns = []
	for (let x = 0; x < width; x++) {
		let opaque = false
		for (let y = Math.ceil(top + (bottom - top) * 0.87); y < top + (bottom - top) * 0.97; y++) {
			if (data[y * width + x]! >= 245) {
				opaque = true
				break
			}
		}
		columns.push(opaque ? '1' : '0')
	}
	const widths = [columns.slice(0, width / 2), columns.slice(width / 2)].map((half) => {
		const shoes = half.join('').match(/^0*(1{3,})(0{2,})(1{3,})0*$/)
		assert.ok(shoes, 'each walker should have a visible gap between their shoes')
		return shoes.slice(1).map(run => run.length)
	})
	assert.ok(widths[0]!.every((size, i) => Math.abs(size - widths[1]![i]!) <= Math.ceil(width / 300)))
})
