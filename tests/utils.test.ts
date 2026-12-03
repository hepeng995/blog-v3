/* eslint-disable test/no-import-node-test -- Use Node's built-in runner without adding a test framework. */
import assert from 'node:assert/strict'
import test from 'node:test'
import {
	getCircularRevealMetrics,
	parseCssTime,
	resolveTargetColorScheme,
	resolveThemeTransitionOrigin,
} from '../app/utils/anim'
import blogConfig from '../blog.config'
import {
	getDomain,
	getGithubUsername,
	getMainDomain,
	isExtLink,
	normalizeContentPath,
	safelyDecodeUriComponent,
} from '../shared/utils/link'
import { formatBytes, getPromptLanguage, highlightHtml, removeHtmlTags } from '../shared/utils/str'
import { isSameUnit, isTimeDiffSignificant, toZonedTemporal } from '../shared/utils/time'

test('shared/utils/link normalizes paths, extracts domains/usernames, and handles bad URI encodings', () => {
	assert.equal(normalizeContentPath('/'), '/')
	assert.equal(normalizeContentPath('/posts/hello///'), '/posts/hello')

	assert.equal(getDomain('https://blog.zhilu.site/2025/a'), 'blog.zhilu.site')
	assert.equal(getMainDomain('https://a.b.github.io/'), 'b.github.io')
	assert.equal(getMainDomain('https://a.b.github.io/', true), 'github.io')
	assert.equal(getGithubUsername('https://github.com/L33Z22L11/blog-v3'), 'L33Z22L11')
	assert.equal(getGithubUsername('https://example.com/user'), '')

	assert.equal(isExtLink('https://example.com'), true)
	assert.equal(isExtLink('/avatar.png'), true)
	assert.equal(isExtLink('/posts/hello'), false)

	assert.equal(safelyDecodeUriComponent('%E4%B8%AD%E6%96%87'), '中文')
	assert.equal(safelyDecodeUriComponent('%E0%A4%A'), '%E0%A4%A')
})

test('shared/utils/str escapes HTML, highlights special-char terms, and formats sizes/prompts', () => {
	assert.equal(
		highlightHtml('<script>C++ & Next.js\nline2</script>', ['C++', 'Next.js'], 'hl'),
		'&lt;script&gt;<mark class="hl">C++</mark> &amp; <mark class="hl">Next.js</mark><br>line2&lt;/script&gt;',
	)
	assert.equal(removeHtmlTags('<p>Hello <b>World</b></p>'), 'Hello World')
	assert.equal(formatBytes(0), '0 Bytes')
	assert.equal(formatBytes(1536), '1.5 KiB')
	assert.equal(getPromptLanguage('$ pnpm test'), 'sh')
	assert.equal(getPromptLanguage(false), 'text')
})

test('shared/utils/time parses zoned/instant/plain timestamps and compares units', () => {
	assert.equal(toZonedTemporal('2026-01-01T12:00:00+09:00[Asia/Tokyo]').timeZoneId, 'Asia/Tokyo')
	assert.equal(toZonedTemporal('2026-01-01T04:00:00Z').timeZoneId, blogConfig.timeZone)
	assert.equal(toZonedTemporal('2026-01-01 12:00:00').timeZoneId, blogConfig.timeZone)

	assert.equal(isSameUnit('2026-05-01', '2026-05-20', 'month'), true)
	assert.equal(isSameUnit('2026-05-01', '2026-06-01', 'month'), false)
	assert.equal(isTimeDiffSignificant('2020-01-01', '2026-01-01', 0.6), true)
	assert.equal(isTimeDiffSignificant('invalid', '2026-01-01', 0.6), true)
})

test('app/utils/anim parseCssTime converts s and ms consistently', () => {
	assert.equal(parseCssTime('0.2s'), 200)
	assert.equal(parseCssTime('150ms'), 150)
	assert.equal(parseCssTime(' .5s '), 500)
})

test('app/utils/anim computes circular reveal metrics, origin fallback, and target color scheme', () => {
	const metrics = getCircularRevealMetrics({ x: 100, y: 760 }, { width: 1200, height: 800 })
	assert.equal(metrics.x, 100)
	assert.equal(metrics.y, 760)
	assert.equal(metrics.radius, Math.hypot(1100, 760))

	const clamped = getCircularRevealMetrics({ x: -20, y: 900 }, { width: 800, height: 600 })
	assert.deepEqual(clamped, { x: 0, y: 600, radius: Math.hypot(800, 600) })

	assert.deepEqual(
		resolveThemeTransitionOrigin({ clientX: 48, clientY: 620 }, { left: 20, top: 600, width: 60, height: 30 }),
		{ x: 48, y: 620 },
	)
	assert.deepEqual(
		resolveThemeTransitionOrigin({ clientX: 0, clientY: 0 }, { left: 20, top: 600, width: 60, height: 30 }),
		{ x: 50, y: 615 },
	)
	assert.deepEqual(
		resolveThemeTransitionOrigin({ clientX: 0, clientY: 0 }, undefined, { width: 1000, height: 800 }),
		{ x: 500, y: 400 },
	)

	assert.equal(resolveTargetColorScheme('light', true), 'light')
	assert.equal(resolveTargetColorScheme('dark', false), 'dark')
	assert.equal(resolveTargetColorScheme('system', true), 'dark')
	assert.equal(resolveTargetColorScheme('system', false), 'light')
})
