<template>
  <div>
    <h1>Hi from News</h1>
    <NewsList :news="news" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  title: "Nyheder & events",
  lang: "dk",
  navInclude: true,
})
const route = useRoute()
const { data: news } = await useAsyncData(route.path, () => {
  return queryCollection('news').all()}
)
//if (!page.value) {
//  throw createError({ statusCode: 404, statusMessage: 'Content not found', fatal: true })
//}
</script>
