import { toArray } from '@vueuse/core'

interface Rect {
	left: number | string
	top: number | string
	width: number | string
	height: number | string
}

type MaybeArray<T> = T | T[]

function toRect(rect: Element | Rect): Rect {
	return rect instanceof Element ? rect.getBoundingClientRect() : rect
}

export const ensurePx = (val?: number | string) => val !== '' && Number.isFinite(Number(val)) ? `${val}px` : val

/** CSS 时间转为 WAAPI 使用的毫秒，兼容构建压缩前后的 s / ms。 */
export function parseCssTime(value: string) {
	const time = value.trim()
	return Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000)
}

export function animateBetweenRects(
	el: MaybeRefOrGetter<Element>,
	rect: MaybeArray<MaybeRefOrGetter<Element> | Rect>,
	options?: KeyframeAnimationOptions,
) {
	const rects = toArray(rect).map(r => toRect(toValue(r)))

	return toValue(el).animate(rects.map(r => ({
		left: ensurePx(r.left),
		top: ensurePx(r.top),
		width: ensurePx(r.width),
		height: ensurePx(r.height),
	})), {
		duration: 100,
		fill: 'forwards',
		...options,
	})
}

export const getFixedDelay = (s: number, fixed = 2) => ({ '--delay': `${s.toFixed(fixed)}s` })

export type ColorSchemeValue = 'light' | 'dark'
export type ColorModePreference = ColorSchemeValue | 'system'

export interface Point2D {
	x: number
	y: number
}

export interface ViewportSize {
	width: number
	height: number
}

export interface ElementRectLike {
	left: number
	top: number
	width: number
	height: number
}

/** 根据触发点坐标与视口尺寸计算覆盖全屏所需的最大扩散半径。 */
export function getCircularRevealMetrics(origin: Point2D, viewport: ViewportSize) {
	const x = Math.min(Math.max(origin.x, 0), viewport.width)
	const y = Math.min(Math.max(origin.y, 0), viewport.height)
	const radius = Math.hypot(
		Math.max(x, viewport.width - x),
		Math.max(y, viewport.height - y),
	)
	return { x, y, radius }
}

/** 优先使用指针点击坐标；键盘激活（0, 0）时回退到按钮中心。 */
export function resolveThemeTransitionOrigin(
	event: Pick<MouseEvent, 'clientX' | 'clientY'>,
	targetRect?: ElementRectLike | null,
	viewport?: ViewportSize,
): Point2D {
	if (event.clientX !== 0 || event.clientY !== 0)
		return { x: event.clientX, y: event.clientY }
	if (targetRect && (targetRect.width > 0 || targetRect.height > 0)) {
		return {
			x: targetRect.left + targetRect.width / 2,
			y: targetRect.top + targetRect.height / 2,
		}
	}
	return {
		x: (viewport?.width ?? 0) / 2,
		y: (viewport?.height ?? 0) / 2,
	}
}

/** 解析用户选择的主题偏好在当前系统设置下实际对应的浅/深色值。 */
export function resolveTargetColorScheme(preference: ColorModePreference, systemDark: boolean): ColorSchemeValue {
	if (preference === 'system')
		return systemDark ? 'dark' : 'light'
	return preference
}
