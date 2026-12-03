<script setup lang="ts">
import ResumeAvatar from '~/components/resume/Avatar.vue'

const { data: resume, error } = await useAsyncData('resume', () => queryCollection('resume').path('/resume').first())

if (error.value)
	throw error.value
if (!resume.value)
	throw createError({ statusCode: 404, statusMessage: 'Resume not found' })

useSeoMeta({
	title: `${resume.value.title} · 个人简历`,
	description: resume.value.description,
	ogType: 'profile',
})
</script>

<template>
<template #aside>
	<WidgetToc v-if="resume" :outline="resume.body.toc" title="简历目录" :show-comments="false" />
</template>

<div v-if="resume" class="resume">
	<header class="resume-profile">
		<div class="identity">
			<div>
				<h1 class="text-creative">
					{{ resume.title }}
				</h1>
				<p class="position">
					求职意向 · {{ resume.position }}
				</p>
			</div>
			<a class="download" href="/assets/resume/he-xiangpeng-resume.pdf" download>
				<Icon name="tabler:download" /> 下载简历 PDF
			</a>
		</div>
		<div class="background">
			<p><Icon name="tabler:school" /> {{ resume.education }}</p>
			<p><Icon name="tabler:id" /> {{ resume.personal }}</p>
		</div>
		<p class="intro">
			{{ resume.description }}
		</p>
		<div class="contacts">
			<a :href="`tel:${resume.phone}`"><Icon name="tabler:phone" /> {{ resume.phone }}</a>
			<a :href="`mailto:${resume.email}`"><Icon name="tabler:mail" /> {{ resume.email }}</a>
		</div>
		<ResumeAvatar :name="resume.title" />
	</header>

	<ContentRenderer :value="resume" tag="article" class="resume-body article" />
</div>
</template>

<style scoped>
.resume {
	container-type: inline-size;
	margin: 1rem;
}

.resume-profile {
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(10rem, 32%);
	column-gap: 1.25rem;

	> :deep(.avatar-panel) {
		grid-area: 1 / 2 / span 4;
	}

	padding: clamp(1rem, 4cqi, 2rem);
}

.identity {
	display: grid;
	grid-template-columns: 1fr;
	align-items: center;
	gap: 0.75rem 1.15rem;

	h1 {
		font-size: clamp(2rem, 6cqi, 2.65rem);
		line-height: 1.15;
	}

	.position {
		margin-top: 0.35rem;
		font-weight: 550;
		color: var(--c-primary);
	}

	.download {
		display: inline-flex;
		align-items: center;
		justify-self: start;
		gap: 0.45rem;
		padding: 0.55rem 0.9rem;
		border-radius: 0.45rem;
		background: var(--c-text-1);
		font-size: 0.875rem;
		color: var(--c-bg);

		&:hover, &:focus-visible {
			background: var(--c-text);
		}
	}
}

@container (max-width: 32rem) {
	.resume-profile {
		grid-template-columns: 1fr;

		> :deep(.avatar-panel) {
			grid-area: 2 / 1;
		}
	}

	.identity {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}
}

.background, .contacts {
	display: flex;
	flex-wrap: wrap;
	gap: 0.45rem 1.3rem;
	font-size: 0.875rem;
	color: var(--c-text-2);

	.iconify {
		margin-inline-end: 0.25rem;
	}
}

.background {
	margin-top: 1.15rem;
}

.intro {
	margin: 0.85rem 0;
	line-height: 1.75;
}

.contacts {
	padding-top: 0.75rem;
	border-top: 1px solid var(--c-border);

	a:hover, a:focus-visible {
		color: var(--c-primary);
	}
}

.resume-body {
	margin: 0;
	line-height: 1.7;

	:deep(h2) {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin: 2rem 0 0.9rem;
		font-size: 1.35rem;

		&::after {
			content: "";
			flex: 1;
			border-top: 1px solid var(--c-border);
		}
	}

	:deep(h3) {
		margin: 1rem 0 0.35rem;
		font-size: 1.05rem;
		color: var(--c-text);
	}

	:deep(strong) {
		background: none;
	}

	:deep(.resume-project) {
		margin: 0.75rem 0;
		padding: clamp(1rem, 3.5cqi, 1.6rem);
		border: 1px solid var(--c-border);
		border-radius: 0.75rem;
		background: var(--ld-bg-card);
	}

	:deep(.resume-project h3), :deep(.resume-role h3) {
		margin-top: 0;
		font-size: 1.15rem;
		line-height: 1.4;
	}

	:deep(.resume-project h3 + p), :deep(.resume-role h3 + p) {
		margin: 0.25rem 0 0.75rem;
		font-size: 0.85rem;
		color: var(--c-text-2);
		font-variant-numeric: tabular-nums;
	}

	:deep(.resume-project li), :deep(.resume-role li) {
		margin-block: 0.4rem;
	}

	:deep(.resume-stack) {
		margin-top: 0.9rem;
		padding-top: 0.7rem;
		border-top: 1px solid var(--c-border);
		font-size: 0.82rem;
		color: var(--c-text-2);

		p {
			margin: 0;
		}
	}

	:deep(.resume-role) {
		position: relative;
		margin: 0;
		padding: 0 0 0.9rem 1.15rem;
		border-inline-start: 1px solid var(--c-border);

		&::before {
			content: "";
			position: absolute;
			inset-inline-start: -0.25rem;
			top: 0.55rem;
			width: 0.45rem;
			height: 0.45rem;
			border-radius: 50%;
			background: var(--c-primary);
		}
	}
}
</style>
