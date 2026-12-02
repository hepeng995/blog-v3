<script setup lang="ts">
const { data: projects } = await useAsyncData('projects:index', () =>
	queryCollection('projects')
		.select('path', 'title', 'description', 'image', 'date', 'updated', 'categories', 'tags', 'featured')
		.order('stem', 'ASC')
		.all(), { default: () => [] })

const featured = computed(() => projects.value.filter(project => project.featured && project.image))
const { listSorted, sortOrder, isAscending } = useArticleSort(projects, { bindOrderQuery: 'sort' })
const { category, categories, listCategorized } = useArticleCategory(listSorted, { bindQuery: 'category' })

useSeoMeta({ title: '项目集', description: '浏览项目介绍、设计手记与开发记录。' })
</script>

<template>
<div>
	<PostSlide v-if="featured.length && !category" class="project-featured" title="精选项目" align="start" :list="featured" />

	<div class="project-list">
		<div class="project-toolbar">
			<p>示例项目</p>
			<PostOrderToggle
				v-model:category="category"
				v-model:sort-order="sortOrder"
				v-model:is-ascending="isAscending"
				:categories
			/>
		</div>

		<ul v-if="listCategorized.length" class="project-grid">
			<li v-for="project in listCategorized" :key="project.path">
				<PostArticle
					class="project-card"
					v-bind="project"
					:to="project.path"
					:use-updated="sortOrder === 'updated'"
				>
					<template #tags>
						<ul v-if="project.tags.length" class="project-tags" aria-label="技术标签">
							<li v-for="tag in project.tags" :key="tag">
								{{ tag }}
							</li>
						</ul>
					</template>
				</PostArticle>
			</li>
		</ul>
		<p v-else class="text-center">
			{{ category ? '这个分类下还没有项目。' : '暂时还没有项目。' }}
		</p>
	</div>
</div>
</template>

<style scoped>
.project-featured :deep(.slide-item) {
	width: max(12rem, 50%);
	max-height: 13rem;
}

.project-list {
	margin: 1rem;
}

.project-toolbar {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 0.5rem 1rem;
	margin-bottom: 1rem;
	color: var(--c-text-2);

	p {
		font-size: 0.85em;
	}
}

.project-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 32rem), 1fr));
	gap: 1rem;

	@media (max-width: 768px) {
		grid-template-columns: minmax(0, 1fr);
	}
}

.project-grid .project-card {
	height: 100%;
	margin: 0;
}

.project-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;

	li {
		padding: 0.2em 0.65em;
		border-radius: 0.35em;
		background-color: var(--c-bg-2);
		font-size: 0.8rem;
		color: var(--c-text-2);
	}
}
</style>
