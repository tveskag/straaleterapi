<template>
  <div>
    <h1>This is a news item</h1>
    <News news:="news.meta" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: news } = await useAsyncData(route.path, () => {
  return queryCollection('news')
    .path(`${route.params.id}`)
    .first()
});
console.log(news.value);
definePageMeta({
  title: "Nyheder & events",
  lang: "dk",
  navInclude: false,
})
//if (!page.value) {
//  throw createError({ statusCode: 404, statusMessage: 'Content not found', fatal: true })
//}
</script>
