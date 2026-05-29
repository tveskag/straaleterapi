<style scoped lang="scss">
nav a {
  text-decoration: none;
  color: var(--base-color);
  font-size: 0.8rem;
  letter-spacing: 0;
}
.final {
  color: var(--text-color);
}
.line {
  align-items: center;
}
.caret {
  margin: 0 0.6rem;
  &::before {
    content: "›";
    font-size: 1.2rem;
  } 
}
</style>

<template>
  <nav class="row line" v-if="final">
    <template v-for="nav in list">
      <NuxtLink :to="nav.path">{{ nav.title }}</NuxtLink>
      <span class="caret"></span>
    </template>
    <a class="final"> {{ final.title }} </a>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{
  crumbs: NavigationItem[],
}>()
const list = computed(() => props.crumbs.slice(0, props.crumbs.length - 1))
const final = computed(() => props.crumbs.at(-1))
</script>
