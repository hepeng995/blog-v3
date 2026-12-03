<script setup lang="ts">
const route = useRoute()
const event = useRequestEvent()
event && setResponseStatus(event, 404)
route.meta.title = '404'
</script>

<template>
<template #aside>
	<WidgetBlogLog />
</template>

<ZError
	icon="line-md:document-delete-twotone"
	title="内容为空或页面不存在"
/>
</template>
