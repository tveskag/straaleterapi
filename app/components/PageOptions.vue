<style scoped lang="scss">
a {
  text-decoration: none;
}
a {
  color: var(--text-color);
}
.active > a {
  color: var(--base-color);
}
/*
:root {
  --base-color: #A78AB1
}
*/
</style>

<template>
<div class="language-selector col">
  <div :class="{'active': collection.lang === 'dk'}">
    <NuxtLink :to="name.startsWith('dccc') ? '/velkommen' : '/aim/velkommen'">
      <span>DK</span>
    </NuxtLink>
  </div>
  <div :class="{'active': collection.lang === 'en'}">
    <NuxtLink :to="name.startsWith('dccc') ? '/en/welcome' : '/aim/en/welcome'">
      <span>EN</span>
    </NuxtLink>
  </div>
</div>

<!-- <div class="dark-light-mode"> -->
  <!-- <a href="">light</a> -->
  <!-- <a href="">dark</a> -->
<!-- </div> -->
</template>

<script setup lang="ts">
const route = useRoute();
const collection = useCollection(route.path);
const name = computed(() => collection.value.name)

watch(route, val => {
  const collect = getCollection(route.path)
  collection.value = collect;
}, {deep: true, immediate: true})
</script>

