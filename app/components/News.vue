<style scoped lang="scss">

</style>

<template>
  <NewsCard :news="news" />
  <ContentRenderer v-if="news.body" :value="news.body" />
</template>

<script setup lang="ts">
const props = defineProps<{
  news: News,
}>()
</script>
