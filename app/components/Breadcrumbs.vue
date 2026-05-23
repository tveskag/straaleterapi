<style scoped lang="scss">
a {
  text-decoration: none;
  color: var(--base-color);
}
a:visited {
  color: var(--base-color);
}
</style>

<template>
  <div class="row" v-if="final">
    <template v-for="nav in list">
      <NuxtLink :to="nav.path">{{ nav.title }}</NuxtLink>
      <span> > </span>
    </template>
    <span> {{ final.title }} </span>
  </div>
</template>

<script setup lang="ts">
type NavigationItem = {
  title: string,
  path: string,
  children?: NavigationItem,
}
const props = defineProps<{
  crumbs: NavigationItem[],
}>()
const list = computed(() => props.crumbs.slice(0, props.crumbs.length - 1))
const final = computed(() => props.crumbs.at(-1))
</script>
