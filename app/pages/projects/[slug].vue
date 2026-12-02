<script setup lang="ts">
const path = useContentPath().value
const { data: project, error } = await useAsyncData(
	`project:${path}`,
	() => queryCollection('projects').path(path).first(),
)

if (error.value)
	throw error.value

if (project.value) {
	useSeoMeta({ title: project.value.title, description: project.value.description, ogType: 'article', ogImage: project.value.image })
}
else {
	const event = useRequestEvent()
	if (event)
		setResponseStatus(event, 404)
	useSeoMeta({ title: '项目不存在' })
}
</script>

<template>
<div v-if="project" class="project-detail">
	<UtilLink to="/projects" class="back-link">
		<Icon name="tabler:arrow-left" /> 返回项目集
	</UtilLink>
	<PostHeader
		:path="project.path"
		:title="project.title"
		:description="project.description"
		:image="project.image"
		:meta="{ hideInfo: true }"
	/>
	<PostExcerpt v-if="project.description" :excerpt="project.description" />
	<ContentRenderer :value="project" tag="article" class="article" />
</div>
<ZError v-else title="项目不存在">
	<template #operation>
		<UtilLink to="/projects">
			返回项目集
		</UtilLink>
	</template>
</ZError>
</template>

<style scoped>
.back-link {
	display: inline-block;
	margin: 1rem;
	font-size: 0.9rem;
	color: var(--c-text-2);

	&:hover, &:focus-visible {
		color: var(--c-primary);
	}
}
</style>
