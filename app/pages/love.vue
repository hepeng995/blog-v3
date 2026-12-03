<script setup lang="ts">
import LoveScene from '~/components/love/Scene.vue'

useSeoMeta({ title: '恋爱空间', description: '把两个人牵手、靠肩和击掌的小瞬间，收进一本可以转动的手记。' })

const journal = [
	{
		date: '2026-12-03',
		label: '2026 年 12 月 3 日',
		entries: [
			{ id: 'stroll', action: '牵手走两步', title: '牵着手，慢慢走', text: '一只小黄鸭挎包，两双往前迈的鞋。手牵在一起，步子也有了默契。', alt: '两人牵着手，一起迈步向前。' },
			{ id: 'portrait', action: '靠一靠', title: '靠近一点', text: '果茶握在手里，脑袋轻轻靠过来。就用这个姿势，留一张双人合影。', alt: '女生左手捧着果茶，靠在男生身旁。' },
			{ id: 'high-five', action: '击个掌', title: '击个掌吧', text: '两只手在半空碰到一起，目光也刚好对上。把这一拍留下来。', alt: '两人转向彼此，抬手击掌。' },
		],
	},
]

const active = ref('')
</script>

<template>
<div class="journal">
	<header class="journal-header">
		<h1 class="text-creative">
			两个人的手记
		</h1>
	</header>

	<section v-for="day in journal" :key="day.date" class="day">
		<h2 class="date">
			<Icon name="tabler:calendar-heart" /><time :datetime="day.date">{{ day.label }}</time>
		</h2>
		<ol class="entries">
			<li v-for="entry in day.entries" :key="entry.id">
				<article :id="entry.id" class="record">
					<LoveScene
						:entry="entry" :active="active === entry.id"
						@activate="active = entry.id" @close="active = ''"
					/>
					<div class="note">
						<h3>{{ entry.title }}</h3>
						<p>{{ entry.text }}</p>
					</div>
				</article>
			</li>
		</ol>
	</section>
</div>
</template>

<style scoped>
.journal {
	max-width: 58rem;
	margin: 1rem auto 3rem;
	padding-inline: clamp(1rem, 3vw, 2rem);
}

.journal-header h1 {
	margin-block: 1.5rem;
	font-size: clamp(2rem, 4vw, 2.8rem);
}

.date {
	display: flex;
	align-items: center;
	gap: 0.55rem;
	margin-block: 1.3rem 1rem;
	font-size: 0.95rem;
	font-weight: 550;
	color: var(--c-text-2);

	.iconify { color: var(--c-primary); }
}

.entries {
	margin-inline-start: 0.45rem;
	padding-inline-start: clamp(1rem, 2.6vw, 1.75rem);
	border-inline-start: 1px solid var(--c-border);
	list-style: none;

	li {
		position: relative;
		margin-bottom: 1.1rem;

		&::before {
			content: "";
			position: absolute;
			inset: 2rem auto auto calc(-1 * clamp(1rem, 2.6vw, 1.75rem) - 0.25rem);
			width: 0.45rem;
			height: 0.45rem;
			border-radius: 50%;
			background: var(--c-primary);
		}
	}
}

.record {
	display: grid;
	grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
	overflow: hidden;
	border: 1px solid var(--c-border);
	border-radius: 0.9rem;
	box-shadow: 0 2px 6px var(--ld-shadow);
	background: var(--ld-bg-card);
}

.note {
	align-self: center;
	padding: clamp(1.1rem, 3.5vw, 2.25rem);

	h3 {
		margin: 0 0 0.6rem;
		font-size: clamp(1.2rem, 2vw, 1.55rem);
	}
	p {
		line-height: 1.85;
		color: var(--c-text-2);
	}
}

@media (max-width: 640px) {
	.record { grid-template-columns: 1fr; }
	.note { padding: 1rem 1.2rem 1.2rem; }
}
</style>
