<style scoped lang="scss">

</style>

<template>
  <div class="list">
    <template v-for="newsItem in news">
      <NewsCard :news="newsItem.meta" />
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  news: News[],
}>()
</script>
