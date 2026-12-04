<script setup lang="ts">
import type { ModelViewerElement } from '@google/model-viewer'

const viewerTag = 'model-viewer'
const panel = useTemplateRef<HTMLElement>('panel')
const viewer = useTemplateRef<ModelViewerElement>('viewer')
const visible = ref(false)
const registered = ref(false)
const failed = ref(false)
const ready = ref(false)
const greeting = ref(false)
const motionPreference = usePreferredReducedMotion()
const documentVisibility = useDocumentVisibility()
const poster = '/assets/resume/avatar-poster.webp'
const modelUrl = '/assets/resume/avatar-hd/model.gltf'
const attempt = ref(0)
let tap: { id: number, x: number, y: number } | undefined

async function loadViewer() {
	failed.value = false
	try {
		await import('@google/model-viewer')
		registered.value = true
	}
	catch {
		failed.value = true
	}
}

useIntersectionObserver(panel, ([entry]) => {
	visible.value = entry?.isIntersecting ?? false
	if (visible.value && !registered.value && !failed.value)
		loadViewer()
})

watchEffect(() => {
	if (!viewer.value || !ready.value)
		return
	if (visible.value && documentVisibility.value === 'visible' && motionPreference.value !== 'reduce')
		viewer.value.play()
	else
		viewer.value.pause()
})

const { start: dismissGreeting } = useTimeoutFn(() => greeting.value = false, 3200, { immediate: false })

function greet() {
	if (!ready.value || !viewer.value || greeting.value)
		return
	greeting.value = true
	// The right-hand wave starts three seconds into Idle Greeting.
	if (motionPreference.value !== 'reduce')
		viewer.value.currentTime = 3
	dismissGreeting()
}

function retryLoad() {
	attempt.value++
	loadViewer()
}

function beginTap(event: PointerEvent) {
	tap = event.isPrimary && event.button === 0
		? { id: event.pointerId, x: event.clientX, y: event.clientY }
		: undefined
}

function trackTap(event: PointerEvent) {
	if (tap && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 8)
		tap = undefined
}

function endTap(event: PointerEvent) {
	trackTap(event)
	const isTap = tap?.id === event.pointerId
	tap = undefined
	if (ready.value && isTap && !greeting.value && viewer.value?.positionAndNormalFromPoint(event.clientX, event.clientY))
		greet()
}
</script>

<template>
<div ref="panel" class="avatar-panel">
	<div class="avatar-stage">
		<component
			:is="viewerTag"
			v-if="registered && !failed"
			ref="viewer"
			:src="attempt ? `${modelUrl}?retry=${attempt}` : modelUrl"
			alt="3D Q 版人物，拖动可旋转，轻点或按回车打招呼"
			animation-name="Idle Greeting"
			camera-controls
			disable-pan
			disable-tap
			camera-orbit="0deg 85deg auto"
			touch-action="pan-y"
			interaction-prompt="none"
			shadow-intensity="0.45"
			@load="ready = true"
			@error="failed = true; ready = false"
			@pointerdown="beginTap"
			@pointermove="trackTap"
			@pointerup="endTap"
			@pointercancel="tap = undefined"
			@keydown.enter.prevent="!$event.repeat && greet()"
			@keydown.space.prevent="!$event.repeat && greet()"
		>
			<!-- Native model-viewer slot. Its default pan marker intercepts drags at the center. -->
			<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -->
			<span slot="pan-target" hidden />
		</component>
		<img v-if="failed || !ready" :src="poster" class="avatar-poster" alt="3D Q 版人物">
	</div>

	<img :src="poster" class="avatar-print-only" alt="3D Q 版人物">

	<div class="greeting" role="status">
		<span v-if="greeting">很高兴认识你！</span>
	</div>

	<div class="avatar-status">
		<button
			v-if="failed"
			type="button"
			class="status-pill is-error"
			@click="retryLoad"
		>
			<Icon name="tabler:refresh" />
			<span>3D 加载失败，点击重试</span>
		</button>
		<button
			v-else-if="ready"
			type="button"
			class="status-pill is-ready"
			:disabled="greeting"
			@click="greet"
		>
			<Icon name="tabler:hand-click" />
			<span>{{ greeting ? '打招呼中…' : '拖动旋转 · 轻点打招呼' }}</span>
		</button>
		<span v-else class="status-pill is-loading" role="status">
			<Icon name="tabler:loader-2" class="spin-icon" />
			<span>3D 形象加载中…</span>
		</span>
	</div>
</div>
</template>

<style scoped>
.avatar-panel {
	display: grid;
	place-items: center;
	align-self: center;
	position: relative;
	overflow: hidden;
	width: 100%;
	height: clamp(14.5rem, 34cqi, 18.5rem);
	max-width: 16.5rem;
	aspect-ratio: 4 / 5;
	margin-inline: auto;
	border: 1px solid var(--c-border);
	border-radius: 0.9rem;
	background: radial-gradient(ellipse at 50% 60%, var(--ld-bg-card), var(--c-bg-2));

	@supports (color: color-mix(in srgb, transparent, transparent)) {
		background: radial-gradient(ellipse at 50% 58%, var(--ld-bg-card) 20%, color-mix(in srgb, var(--c-primary) 10%, var(--c-bg-2)));
	}

	&::before {
		content: "";
		position: absolute;
		inset-block-end: 10%;
		inset-inline: 18%;
		height: 1.5rem;
		border-radius: 50%;
		background: radial-gradient(ellipse, var(--ld-shadow), transparent 72%);
		pointer-events: none;
	}
}

.avatar-stage {
	position: relative;
	width: 100%;
	height: 100%;

	model-viewer, .avatar-poster {
		display: block;
		width: 100%;
		height: 100%;
	}

	model-viewer {
		--progress-bar-height: 0px;
		--poster-color: transparent;

		position: relative;
		background: transparent;
		z-index: 1;
	}

	.avatar-poster {
		position: absolute;
		inset: 0;
		padding: 0.35rem 0.35rem 1.8rem;
		object-fit: contain;
		pointer-events: none;
	}
}

.avatar-print-only {
	display: none;
}

.greeting {
	position: absolute;
	inset-block-start: 0.65rem;
	inset-inline-start: 0.65rem;
	pointer-events: none;
	z-index: 2;

	> span {
		display: block;
		padding: 0.28rem 0.65rem;
		border: 1px solid var(--c-primary-soft);
		border-radius: 0.75rem 0.75rem 0.75rem 0.15rem;
		box-shadow: var(--box-shadow-2);
		background: var(--ld-bg-card);
		font-size: 0.78rem;
		color: var(--c-text);

		@media (prefers-reduced-motion: no-preference) {
			animation: greet-in 180ms ease-out;
		}
	}
}

.avatar-status {
	display: flex;
	justify-content: center;
	position: absolute;
	inset-block-end: 0.5rem;
	inset-inline: 0.5rem;
	pointer-events: none;
	z-index: 2;
}

.status-pill {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
	padding: 0.24rem 0.65rem;
	border: 1px solid var(--c-border);
	border-radius: 999px;
	background: var(--c-bg-a80);
	backdrop-filter: blur(6px);
	font-size: 0.72rem;
	color: var(--c-text-2);
	transition: border-color 0.2s, color 0.2s;
	pointer-events: auto;

	&.is-ready:not(:disabled):hover,
	&.is-ready:not(:disabled):focus-visible,
	&.is-error:hover,
	&.is-error:focus-visible {
		border-color: var(--c-primary);
		color: var(--c-primary);
	}

	&.is-ready:disabled {
		opacity: 0.85;
	}
}

.spin-icon {
	@media (prefers-reduced-motion: no-preference) {
		animation: spin 1.1s linear infinite;
	}
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}

@keyframes greet-in {
	from {
		opacity: 0;
		transform: translateY(0.25rem);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

@media print {
	.avatar-panel {
		width: 6.4rem;
		height: 8.4rem;
		max-width: none;
		border: 1px solid #D4D7DD;
		border-radius: 0.5rem;
		background: #FFF;

		&::before {
			display: none;
		}
	}

	.avatar-stage,
	.greeting,
	.avatar-status {
		display: none !important;
	}

	.avatar-print-only {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
}
</style>
