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

const { copy: copyPhone, copied: phoneCopied } = useCopy(resume.value.phone)
const { copy: copyEmail, copied: emailCopied } = useCopy(resume.value.email)
</script>

<template>
<template #aside>
	<WidgetToc v-if="resume" :outline="resume.body.toc" title="简历目录" :show-comments="false" />
</template>

<div v-if="resume" class="resume">
	<Icon v-show="false" name="tabler:check" />

	<header class="resume-profile">
		<div class="profile-main">
			<div class="identity">
				<div class="name-row">
					<h1 class="text-creative">
						{{ resume.title }}
					</h1>
					<span class="position-badge">
						<Icon name="tabler:sparkles" />
						<span>求职意向 · {{ resume.position }}</span>
					</span>
				</div>

				<div class="background">
					<p><Icon name="tabler:school" /> {{ resume.education }}</p>
					<p><Icon name="tabler:id" /> {{ resume.personal }}</p>
				</div>
			</div>

			<p class="intro">
				{{ resume.description }}
			</p>

			<div class="contacts">
				<div class="contact-pill">
					<a :href="`tel:${resume.phone}`" class="contact-link">
						<Icon name="tabler:phone" />
						<span>{{ resume.phone }}</span>
					</a>
					<button
						type="button"
						class="copy-btn"
						:class="{ 'is-copied': phoneCopied }"
						:aria-label="phoneCopied ? '已复制手机号' : '复制手机号'"
						:title="phoneCopied ? '已复制' : '复制手机号'"
						@click="copyPhone()"
					>
						<Icon :name="phoneCopied ? 'tabler:check' : 'tabler:copy'" />
					</button>
				</div>

				<div class="contact-pill">
					<a :href="`mailto:${resume.email}`" class="contact-link">
						<Icon name="tabler:mail" />
						<span>{{ resume.email }}</span>
					</a>
					<button
						type="button"
						class="copy-btn"
						:class="{ 'is-copied': emailCopied }"
						:aria-label="emailCopied ? '已复制邮箱' : '复制邮箱'"
						:title="emailCopied ? '已复制' : '复制邮箱'"
						@click="copyEmail()"
					>
						<Icon :name="emailCopied ? 'tabler:check' : 'tabler:copy'" />
					</button>
				</div>
			</div>
		</div>

		<ResumeAvatar :name="resume.title" />
	</header>

	<ContentRenderer :value="resume" tag="article" class="resume-body article" />

	<footer class="resume-footer-bar">
		<span class="footer-note">感谢阅读，欢迎随时联系交流</span>
		<div class="footer-actions">
			<button type="button" class="action-btn" @click="copyEmail()">
				<Icon :name="emailCopied ? 'tabler:check' : 'tabler:mail'" />
				<span>{{ emailCopied ? '邮箱已复制' : '复制邮箱' }}</span>
			</button>
			<a class="action-btn is-primary" href="/assets/resume/he-xiangpeng-resume.pdf" download>
				<Icon name="tabler:download" />
				<span>下载 PDF</span>
			</a>
			<a class="action-btn" href="#main-content" aria-label="返回顶部">
				<Icon name="tabler:arrow-up" />
				<span>顶部</span>
			</a>
		</div>
	</footer>
</div>
</template>

<style scoped>
.resume {
	container-type: inline-size;
	display: grid;
	gap: 1.65rem;
	margin: 1rem;
}

.resume-profile {
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(11.5rem, 33%);
	align-items: center;
	gap: 1.25rem 1.75rem;
	padding: clamp(1.2rem, 4cqi, 1.9rem);
	border: 1px solid var(--c-border);
	border-radius: 1rem;
	box-shadow: var(--box-shadow-1);
	background:
		radial-gradient(circle at 86% 22%, var(--c-primary-soft), transparent 52%),
		var(--ld-bg-card);
}

.profile-main {
	display: grid;
	gap: 0.95rem;
	min-width: 0;
}

.identity {
	display: grid;
	gap: 0.65rem;
}

.name-row {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 0.55rem 0.9rem;

	h1 {
		font-size: clamp(1.95rem, 5.5cqi, 2.55rem);
		line-height: 1.15;
		color: var(--c-text);
	}
}

.position-badge {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
	padding: 0.25rem 0.72rem;
	border: 1px solid var(--c-primary-soft);
	border-radius: 999px;
	background: var(--c-primary-soft);
	font-size: 0.84rem;
	font-weight: 550;
	color: var(--c-primary);
}

.background {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem 1.2rem;
	font-size: 0.875rem;
	color: var(--c-text-2);

	.iconify {
		margin-inline-end: 0.25rem;
		color: var(--c-text-2);
	}
}

.intro {
	margin: 0;
	font-size: 0.95rem;
	line-height: 1.75;
	color: var(--c-text-1);
}

.contacts {
	display: flex;
	flex-wrap: wrap;
	gap: 0.55rem;
	padding-top: 0.85rem;
	border-top: 1px solid var(--c-border);
}

.contact-pill {
	display: inline-flex;
	align-items: center;
	overflow: hidden;
	border: 1px solid var(--c-border);
	border-radius: 0.5rem;
	background: var(--c-bg-1);
	font-size: 0.84rem;
	color: var(--c-text-2);
	transition: border-color 0.2s;

	&:hover, &:focus-within {
		border-color: var(--c-primary-soft);
	}
}

.contact-link {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
	padding: 0.32rem 0.55rem;
	font-variant-numeric: tabular-nums;
	transition: color 0.2s;

	&:hover, &:focus-visible {
		color: var(--c-primary);
	}
}

.copy-btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 0.32rem 0.5rem;
	border-inline-start: 1px solid var(--c-border);
	color: var(--c-text-2);
	transition: background-color 0.2s, color 0.2s;

	&:hover, &:focus-visible {
		background: var(--c-bg-2);
		color: var(--c-primary);
	}

	&.is-copied {
		background: var(--c-primary-soft);
		color: var(--c-primary);
	}
}

.footer-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 0.6rem;
}

.action-btn {
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	padding: 0.48rem 0.9rem;
	border: 1px solid var(--c-border);
	border-radius: 0.55rem;
	background: var(--c-bg-1);
	font-size: 0.85rem;
	font-weight: 500;
	color: var(--c-text-1);
	transition: border-color 0.2s, background-color 0.2s, color 0.2s, box-shadow 0.2s;

	&:hover, &:focus-visible {
		border-color: var(--c-primary);
		background: var(--c-bg-2);
		color: var(--c-primary);
	}

	&.is-primary {
		border-color: transparent;
		background: var(--c-primary);
		color: var(--c-bg);

		&:hover, &:focus-visible {
			opacity: 0.92;
			box-shadow: var(--box-shadow-2);
			background: var(--c-primary);
			color: var(--c-bg);
		}
	}
}

.resume-body {
	margin: 0;
	line-height: 1.72;

	:deep(> h2) {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin: 2rem 0 0.95rem;
		font-size: 1.3rem;

		&::before {
			content: "";
			flex-shrink: 0;
			width: 0.28rem;
			height: 1.05em;
			border-radius: 999px;
			background: linear-gradient(to bottom, var(--c-primary), var(--c-accent));
		}

		&::after {
			content: "";
			flex: 1;
			border-top: 1px solid var(--c-border);
		}
	}

	:deep(> h2:first-child) {
		margin-top: 0.25rem;
	}

	:deep(h3) {
		margin: 0.9rem 0 0.35rem;
		font-size: 1.08rem;
		color: var(--c-text);
	}

	:deep(strong) {
		background: none;
		font-weight: 600;
		color: var(--c-text);
	}

	:deep(:is(.resume-project, .resume-internship)) {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.35rem 1rem;
		margin: 0.85rem 0;
		padding: clamp(1.05rem, 3.5cqi, 1.5rem);
		border: 1px solid var(--c-border);
		border-radius: 0.85rem;
		box-shadow: var(--box-shadow-1);
		background: var(--ld-bg-card);
		transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;

		&:hover {
			border-color: var(--c-primary-soft);
			box-shadow: var(--box-shadow-2);

			@media (prefers-reduced-motion: no-preference) {
				transform: translateY(-1px);
			}
		}

		> :not(h3, h3 + p) {
			grid-column: 1 / -1;
		}

		> h3 {
			margin: 0;
			font-size: 1.14rem;
			line-height: 1.35;
		}

		> h3 + p {
			justify-self: end;
			margin: 0;
			padding: 0.18em 0.65em;
			border: 1px solid var(--c-border);
			border-radius: 999px;
			background: var(--c-bg-2);
			font-size: 0.78rem;
			white-space: nowrap;
			color: var(--c-text-2);
			font-variant-numeric: tabular-nums;
		}

		> p:not(h3 + p) {
			margin: 0.35rem 0 0.2rem;
		}

		> ul {
			margin: 0.15rem 0 0;
		}

		li {
			margin-block: 0.4rem;
		}
	}

	:deep(.resume-internship) {
		border-color: var(--c-primary-soft);
		background:
			radial-gradient(circle at 96% 8%, var(--c-primary-soft), transparent 48%),
			var(--ld-bg-card);

		> h3 + p {
			border-color: var(--c-primary-soft);
			background: var(--c-primary-soft);
			font-weight: 550;
			color: var(--c-primary);
		}
	}

	:deep(.resume-skills) {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.85rem;
		margin: 0.75rem 0;
	}

	:deep(.resume-skill-card) {
		display: flex;
		flex-direction: column;
		padding: clamp(1rem, 3cqi, 1.35rem);
		border: 1px solid var(--c-border);
		border-radius: 0.85rem;
		box-shadow: var(--box-shadow-1);
		background: var(--ld-bg-card);

		&.is-featured {
			border-color: var(--c-primary-soft);
			background:
				radial-gradient(circle at 95% 8%, var(--c-primary-soft), transparent 55%),
				var(--ld-bg-card);
		}

		&.is-wide {
			grid-column: 1 / -1;

			> ul:not([class]) {
				display: grid;
				grid-template-columns: repeat(2, minmax(0, 1fr));
				column-gap: 1.75rem;
			}
		}

		> h3 {
			display: flex;
			align-items: center;
			gap: 0.45rem;
			margin: 0 0 0.55rem;
			font-size: 1.06rem;

			&::before {
				content: "";
				flex-shrink: 0;
				width: 0.42rem;
				height: 0.42rem;
				border-radius: 50%;
				background: var(--c-primary);
			}
		}

		> p, > ul:not([class]) {
			flex: 1;
			margin: 0;
		}

		> p {
			font-size: 0.9rem;
			line-height: 1.72;
			color: var(--c-text-1);
		}

		li {
			margin-block: 0.32rem;
		}
	}

	:deep(.resume-timeline) {
		display: grid;
		gap: 0.85rem;
		position: relative;
		margin: 0.75rem 0;
		padding-inline-start: 1.5rem;

		&::before {
			content: "";
			position: absolute;
			inset-block: 1.25rem;
			inset-inline-start: 0.4rem;
			width: 2px;
			border-radius: 999px;
			background: linear-gradient(to bottom, var(--c-primary), var(--c-border) 58%, transparent);
		}
	}

	:deep(.resume-role) {
		position: relative;
		margin: 0;
		padding: clamp(0.95rem, 3cqi, 1.3rem);
		border: 1px solid var(--c-border);
		border-radius: 0.85rem;
		box-shadow: var(--box-shadow-1);
		background: var(--ld-bg-card);

		&::before {
			content: "";
			position: absolute;
			inset-inline-start: calc(-1.41rem + 1px);
			top: 1.25rem;
			width: 0.62rem;
			height: 0.62rem;
			border: 2px solid var(--c-primary);
			border-radius: 50%;
			box-shadow: 0 0 0 3px var(--c-bg-1);
			background: var(--ld-bg-card);
		}

		> h3 {
			margin: 0;
			font-size: 1.08rem;
			line-height: 1.35;
		}

		> h3 + p {
			margin: 0.25rem 0 0.6rem;
			font-size: 0.84rem;
			color: var(--c-text-2);
			font-variant-numeric: tabular-nums;
		}

		> ul {
			margin: 0;
		}

		li {
			margin-block: 0.35rem;
		}
	}

	:deep(.resume-honors) {
		margin: 0.75rem 0;

		ul {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.7rem;
			margin: 0;
			padding-inline-start: 0;
			list-style: none;
		}

		li {
			display: flex;
			align-items: baseline;
			gap: 0.65rem;
			margin: 0;
			padding: 0.8rem 1rem;
			border: 1px solid var(--c-border);
			border-radius: 0.75rem;
			box-shadow: var(--box-shadow-1);
			background: var(--ld-bg-card);
			font-size: 0.9rem;
			line-height: 1.55;
			color: var(--c-text-1);

			&:last-child:nth-child(odd) {
				grid-column: 1 / -1;
			}
		}

		strong {
			flex-shrink: 0;
			padding: 0.12em 0.52em;
			border-radius: 0.4em;
			background: var(--c-primary-soft);
			font-family: var(--font-monospace);
			font-size: 0.78rem;
			font-weight: 600;
			color: var(--c-primary);
			font-variant-numeric: tabular-nums;
		}
	}

	:deep(.resume-summary) {
		margin: 0.75rem 0 0;
		padding: clamp(1.05rem, 3.5cqi, 1.45rem);
		border: 1px solid var(--c-border);
		border-inline-start: 3px solid var(--c-primary);
		border-radius: 0.85rem;
		box-shadow: var(--box-shadow-1);
		background: var(--ld-bg-card);

		ul {
			margin: 0;
		}

		li {
			margin-block: 0.45rem;
			line-height: 1.75;
		}

		p {
			margin: 0;
			line-height: 1.8;
			color: var(--c-text-1);

			& + p {
				margin-top: 0.75rem;
			}
		}
	}
}

.resume-footer-bar {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem 1rem;
	padding: 0.95rem 1.2rem;
	border: 1px solid var(--c-border);
	border-radius: 0.85rem;
	background: var(--ld-bg-card);
}

.footer-note {
	font-size: 0.86rem;
	color: var(--c-text-2);
}

@container (max-width: 34rem) {
	.resume-profile {
		grid-template-columns: 1fr;

		> :deep(.avatar-panel) {
			order: -1;
		}
	}

	.resume-body {
		:deep(:is(.resume-project, .resume-internship)) {
			grid-template-columns: 1fr;

			> h3 + p {
				justify-self: start;
			}
		}

		:deep(.resume-skills),
		:deep(.resume-skill-card.is-wide > ul:not([class])),
		:deep(.resume-honors ul) {
			grid-template-columns: 1fr;
		}
	}
}

@media print {
	:global(#blog-root:has(.resume)) {
		display: block;
		max-width: none;
		background: #FFF;
		color: #1F2329;
	}

	:global(#blog-root:has(.resume) > :is(#blog-sidebar, .blog-aside-track, .blog-footer, .panel-anchor)) {
		display: none !important;
	}

	:global(#blog-root:has(.resume) > #main-content) {
		margin: 0;
		padding: 0;
	}

	.resume {
		gap: 1rem;
		margin: 0;
		color: #1F2329;
	}

	.resume-profile {
		grid-template-columns: minmax(0, 1fr) auto;
		padding: 1rem 1.15rem;
		border-color: #DCDFE6;
		box-shadow: none;
		background: #FFF;
	}

	.position-badge {
		border-color: #B3C8FF;
		background: #EEF3FF;
		color: #1D4ED8;
	}

	.background, .contact-link {
		color: #4E5969;
	}

	.contact-pill {
		border-color: #DCDFE6;
		background: #F8FAFC;
	}

	.copy-btn, .resume-footer-bar {
		display: none !important;
	}

	.resume-body {
		line-height: 1.55;

		:deep(> h2) {
			margin: 1.15rem 0 0.6rem;
			break-after: avoid;
			color: #1F2329;
		}

		:deep(.resume-project),
		:deep(.resume-internship),
		:deep(.resume-skill-card),
		:deep(.resume-role),
		:deep(.resume-honors li),
		:deep(.resume-summary) {
			border-color: #DCDFE6;
			box-shadow: none;
			background: #FFF;
			break-inside: avoid;
		}

		:deep(:is(.resume-project, .resume-internship) > h3 + p) {
			border-color: #DCDFE6;
			background: #F6F7F9;
			color: #4E5969;
		}

		:deep(.resume-honors strong) {
			background: #EEF3FF;
			color: #1D4ED8;
		}

		:deep(.resume-role::before) {
			box-shadow: 0 0 0 2px #FFF;
			background: #FFF;
		}
	}
}
</style>
