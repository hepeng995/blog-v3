<script setup lang="ts">
const props = withDefaults(defineProps<{
	label?: string
	icon?: string
	items?: string[]
	highlight?: string[]
	compact?: boolean
}>(), {
	icon: 'tabler:stack-2',
	items: () => [],
	highlight: () => [],
	compact: false,
})

const highlightSet = computed(() => new Set(props.highlight))
</script>

<template>
<div class="resume-stack" :class="{ compact }">
	<span v-if="label" class="stack-label">
		<Icon :name="icon" />
		<span>{{ label }}</span>
	</span>
	<ul class="stack-list" :aria-label="label || '技术栈'">
		<li
			v-for="item in items"
			:key="item"
			class="stack-chip"
			:class="{ 'is-highlight': highlightSet.has(item) }"
		>
			{{ item }}
		</li>
	</ul>
</div>
</template>

<style scoped>
.resume-stack {
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	gap: 0.5rem 0.75rem;
	margin-top: 0.9rem;
	padding-top: 0.75rem;
	border-top: 1px dashed var(--c-border);

	&.compact {
		margin-top: 0.7rem;
		padding-top: 0.65rem;
	}
}

.stack-label {
	display: inline-flex;
	flex-shrink: 0;
	align-items: center;
	gap: 0.3rem;
	font-size: 0.8rem;
	font-weight: 550;
	color: var(--c-text-2);

	.iconify {
		color: var(--c-primary);
	}
}

.stack-list {
	display: flex;
	flex-wrap: wrap;
	gap: 0.38rem;
	margin: 0;
	padding: 0;
	list-style: none;
}

.stack-chip {
	padding: 0.16em 0.58em;
	border: 1px solid var(--c-border);
	border-radius: 0.42em;
	background-color: var(--c-bg-2);
	font-family: var(--font-monospace);
	font-size: 0.76rem;
	line-height: 1.45;
	color: var(--c-text-2);
	transition: border-color 0.2s, color 0.2s;

	&.is-highlight {
		border-color: var(--c-primary-soft);
		background-color: var(--c-primary-soft);
		font-weight: 550;
		color: var(--c-primary);
	}
}

@media print {
	.resume-stack {
		margin-top: 0.55rem;
		padding-top: 0.5rem;
		border-top-color: #DCDFE6;
	}

	.stack-chip {
		border-color: #D4D7DD;
		background-color: #F6F7F9;
		color: #303133;

		&.is-highlight {
			border-color: #B3C8FF;
			background-color: #EEF3FF;
			color: #1D4ED8;
		}
	}
}
</style>
