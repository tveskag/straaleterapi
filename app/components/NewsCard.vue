<style scoped lang="scss">

</style>

<template>
  <div class="card">
    <div class="card-image">
    </div>
    <div class="card-main">
      <h3> {{ news.title }} </h3>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  news: News,
}>()

</script>
