<script setup lang="ts">
import type { ColorModePreference } from '~/utils/anim'

const appConfig = useAppConfig()
const colorMode = useColorMode()
const reducedMotion = usePreferredReducedMotion()
const mounted = useMounted()

let activeToken: symbol | undefined

function switchTheme(event: MouseEvent, themeName: ColorModePreference) {
	if (colorMode.preference === themeName)
		return

	const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
	const nextValue = resolveTargetColorScheme(themeName, systemDark)
	if (
		!document.startViewTransition
		|| reducedMotion.value === 'reduce'
		|| colorMode.forced
		|| nextValue === colorMode.value
	) {
		colorMode.preference = themeName
		return
	}

	const buttonRect = event.currentTarget instanceof Element
		? event.currentTarget.getBoundingClientRect()
		: undefined
	const viewport = { width: window.innerWidth, height: window.innerHeight }
	const origin = resolveThemeTransitionOrigin(event, buttonRect, viewport)
	const { x, y, radius } = getCircularRevealMetrics(origin, viewport)

	const token = Symbol('theme-transition')
	activeToken = token
	const root = document.documentElement

	root.style.setProperty('--theme-x', `${x}px`)
	root.style.setProperty('--theme-y', `${y}px`)
	root.style.setProperty('--theme-r', `${radius}px`)
	root.dataset.themeTransition = ''

	const cleanup = () => {
		if (activeToken !== token)
			return
		delete root.dataset.themeTransition
		root.style.removeProperty('--theme-x')
		root.style.removeProperty('--theme-y')
		root.style.removeProperty('--theme-r')
		activeToken = undefined
	}

	try {
		const transition = document.startViewTransition(async () => {
			colorMode.preference = themeName
			await nextTick()
		})
		transition.finished.catch(() => {}).finally(cleanup)
	}
	catch {
		colorMode.preference = themeName
		cleanup()
	}
}
</script>

<template>
<div class="theme-toggle">
	<button
		v-for="(themeData, themeName) in appConfig.themes"
		:key="themeName"
		v-tip="themeData.tip"
		:aria-label="themeData.tip"
		:class="{ active: mounted && !colorMode.unknown && colorMode.preference === themeName }"
		@click="switchTheme($event, themeName)"
	>
		<Icon :name="themeData.icon" />
	</button>
</div>
</template>

<style scoped>
.theme-toggle {
	display: flex;
	gap: 3px;
	width: fit-content;
	margin: 0 auto;
	padding: 2px;
	border: 1px solid var(--c-border);
	border-radius: 1rem;
	background-color: var(--c-bg-2);

	> button {
		padding: 4px 1rem;
		border-radius: 1rem;
		transition: all 0.1s;

		&:hover {
			background-color: var(--c-bg-soft);
			color: var(--c-text-1);
		}

		&.active {
			box-shadow: var(--box-shadow-2);
			background-color: var(--ld-bg-card);
			color: var(--c-text-1);
			cursor: auto;
		}
	}
}
</style>
