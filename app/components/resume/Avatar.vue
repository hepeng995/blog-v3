<script setup lang="ts">
import type { ModelViewerElement } from '@google/model-viewer'

defineProps<{ name: string }>()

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
	<component
		:is="viewerTag"
		v-if="registered && !failed"
		ref="viewer"
		:src="attempt ? `${modelUrl}?retry=${attempt}` : modelUrl"
		:alt="`${name}的 Q 版人物，拖动可旋转，轻点或按回车打招呼`"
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
	<button v-if="failed" class="avatar-retry" type="button" aria-label="重新载入 3D 人物" title="重新载入 3D 人物" @click="attempt++; loadViewer()">
		<img :src="poster" class="avatar-poster" alt="">
	</button>
	<img v-else-if="!ready" :src="poster" class="avatar-poster" :alt="`${name}的 Q 版人物`">
	<div class="greeting" role="status">
		<span v-if="greeting">很高兴认识你！</span>
	</div>
</div>
</template>

<style scoped>
.avatar-panel {
	align-self: center;
	position: relative;
	height: clamp(14rem, 34cqi, 18rem);
	max-width: 100%;
	aspect-ratio: 4 / 5;
	margin-inline: auto;

	model-viewer, .avatar-poster {
		display: block;
		width: 100%;
		height: 100%;
	}

	.avatar-retry {
		position: absolute;
		inset: 0;
		background: transparent;
		cursor: pointer;
	}

	model-viewer {
		--progress-bar-height: 0px;
		--poster-color: transparent;

		background: transparent;
	}

	.avatar-poster {
		position: absolute;
		inset: 0;
		object-fit: contain;
		pointer-events: none;
	}
}

.greeting {
	position: absolute;
	inset-block-start: 0;
	inset-inline-end: 0;
	pointer-events: none;

	> span {
		display: block;
		padding: 0.25rem 0.55rem;
		border-radius: 0.7rem 0.7rem 0.7rem 0.15rem;
		box-shadow: 0 2px 8px var(--c-border);
		background: var(--ld-bg-card);
		font-size: 0.8rem;
		color: var(--c-text);

		@media (prefers-reduced-motion: no-preference) {
			animation: greet-in 180ms ease-out;
		}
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
</style>
