<style scoped lang="scss">
</style>

<template>
  <div class="dccc">
    <NuxtRouteAnnouncer />
    <slot />
    <Footer v-if="footer" :footer="footer" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  lang: string
}>()

const route = useRoute();
const collection = useCollection(route.path);
const domain = computed(() => collection.value.name);

const { data: cms } = await useAsyncData(
  `cms-2-${domain.value}`,
  () => queryCollection('cms')
    .where('stem', '=', `db/cms/${domain.value}`)
    .first()
);
const footer = computed(() => cms.value.meta.footer)
</script>
