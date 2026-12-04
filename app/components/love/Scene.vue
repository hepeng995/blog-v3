<script setup lang="ts">
import type { ModelViewerElement } from '@google/model-viewer'

const props = defineProps<{ entry: { id: string, action: string, alt: string, title: string }, active: boolean }>()
const emit = defineEmits<{ activate: [], close: [] }>()
const panel = useTemplateRef<HTMLElement>('panel')
const viewer = useTemplateRef<ModelViewerElement>('viewer')
const viewerTag = 'model-viewer'
const registered = ref(false)
const state = ref<'loading' | 'ready' | 'error'>('loading')
const acting = ref(false)
const visible = ref(false)
const visibility = useDocumentVisibility()
const motion = usePreferredReducedMotion()
const attempt = ref(0)
const path = computed(() => `/assets/love/${props.entry.id}/`)
const animatedPreview = computed(() => visible.value && visibility.value === 'visible' && motion.value !== 'reduce')
const preview = computed(() => path.value + (animatedPreview.value ? 'idle.webp' : 'cover.webp'))
let pointer: { id: number, x: number, y: number } | undefined

useIntersectionObserver(panel, ([entry]) => visible.value = !!entry?.isIntersecting)

async function open() {
	state.value = 'loading'
	acting.value = true
	emit('activate')
	try {
		await import('@google/model-viewer')
		registered.value = true
	}
	catch {
		state.value = 'error'
		acting.value = false
	}
}

watch(() => props.active, (active) => {
	if (!active) {
		acting.value = false
		pointer = undefined
	}
})

function act() {
	if (state.value === 'ready' && !acting.value)
		acting.value = true
}

watchEffect(() => {
	const model = viewer.value
	if (!props.active || !model || state.value !== 'ready')
		return
	if (!visible.value || visibility.value !== 'visible') {
		model.pause()
		return
	}
	const name = acting.value ? 'Together' : 'Idle'
	if (model.animationName !== name) {
		model.animationName = name
		model.play({ repetitions: acting.value ? 1 : Infinity })
		model.currentTime = 0
	}
	if (!acting.value && motion.value === 'reduce')
		model.pause()
	else if (model.paused)
		model.play({ repetitions: acting.value ? 1 : Infinity })
}, { flush: 'post' })

function finished() {
	if (viewer.value?.animationName === 'Together')
		acting.value = false
}

function beginTap(e: PointerEvent) {
	pointer = e.isPrimary && e.button === 0 ? { id: e.pointerId, x: e.clientX, y: e.clientY } : undefined
}

function trackTap(e: PointerEvent) {
	if (pointer && Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) > 8)
		pointer = undefined
}

function endTap(e: PointerEvent) {
	trackTap(e)
	const tap = pointer?.id === e.pointerId
	pointer = undefined
	if (tap && !acting.value && viewer.value?.positionAndNormalFromPoint(e.clientX, e.clientY))
		act()
}

function retry() {
	attempt.value++
	open()
}
</script>

<template>
<div ref="panel" class="scene" :class="entry.id">
	<button v-if="!active" type="button" class="cover" :aria-label="`${entry.title}：${entry.action}`" @click="open">
		<img :src="preview" :alt="entry.alt" width="640" height="480">
		<span class="pill"><Icon name="tabler:hand-click" /> {{ entry.action }}</span>
	</button>
	<template v-else>
		<component
			:is="viewerTag" v-if="registered && state !== 'error'" :key="attempt" ref="viewer" class="viewer"
			:src="path + (attempt ? `model.gltf?retry=${attempt}` : 'model.gltf')"
			:alt="`${entry.alt}轻点人物可${entry.action}，拖动可旋转。`"
			camera-controls disable-pan disable-tap interaction-prompt="none"
			touch-action="pan-y" camera-orbit="0deg 85deg auto" shadow-intensity="0.4"
			animation-crossfade-duration="150"
			@load="state = 'ready'" @error="state = 'error'; acting = false" @finished="finished"
			@pointerdown="beginTap" @pointermove="trackTap" @pointerup="endTap" @pointercancel="pointer = undefined"
		>
			<!-- Native web component slot, so a drag can start at the center. -->
			<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -->
			<span slot="pan-target" hidden />
		</component>
		<img v-if="state !== 'ready'" class="placeholder" :src="preview" :alt="entry.alt" width="640" height="480">
		<button type="button" class="close" :aria-label="`收起《${entry.title}》的 3D 合影`" title="收起 3D" @click="emit('close')">
			<Icon name="tabler:x" />
		</button>
		<button v-if="state === 'ready'" type="button" class="pill" :disabled="acting" @click="act">
			<Icon name="tabler:hand-click" /> {{ entry.action }}
		</button>
		<div v-else class="hint" role="status">
			<template v-if="state === 'error'">
				加载失败 <button type="button" @click="retry">
					重试
				</button>
			</template>
			<template v-else>
				正在准备互动…
			</template>
		</div>
	</template>
</div>
</template>

<style scoped>
.scene {
	--wash: #84BEB0;

	container-type: size;
	position: relative;
	height: clamp(15rem, 28vw, 19rem);
	background: radial-gradient(ellipse at 50% 54%, var(--ld-bg-card), color-mix(in srgb, var(--wash) 17%, var(--ld-bg-card)));
	isolation: isolate;
	&.portrait { --wash: #E0AD80; }
	&.high-five { --wash: #B2AAD9; }

	.viewer, .cover, .placeholder {
		display: block;
		width: 100%;
		height: 100%;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	/* Match the contained 4:3 preview, including on narrow cards. */
	.viewer {
		--progress-bar-height: 0px;

		position: absolute;
		inset: 0;
		width: min(100%, 133.333333cqh);
		height: min(100%, 75cqw);
		margin: auto;
	}
	.cover {
		background: transparent;
		cursor: pointer;
	}
	.placeholder {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
}

.pill, .close, .hint {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
	position: absolute;
	padding: 0.35rem 0.65rem;
	border-radius: 1rem;
	background: var(--c-bg-a80);
	font-size: 0.78rem;
	color: var(--c-text-1);
}

.pill, .hint { inset: auto 0.65rem 0.65rem auto; }
.close {
	inset: 0.65rem 0.65rem auto auto;
	padding: 0.5rem;
}
.hint button { color: var(--c-primary); }
.cover:focus-visible { outline-offset: -3px; }

@media (max-width: 640px) {
	.scene { height: 15rem; }
}
</style>
