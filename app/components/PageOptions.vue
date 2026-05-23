<style lang="scss">
a {
  text-decoration: none;
}
a:link {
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
  <div :class="lang === 'dk' ? 'active' : ''">
    <NuxtLink to="/velkommen">
      <span>DK</span>
    </NuxtLink>
  </div>
  <div :class="lang === 'en' ? 'active' : ''">
    <NuxtLink to="/en/welcome">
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
const props = defineProps<{
  lang: string,
}>()
 // Take language option from first part of url path ....dk/{en}/...
 // Take dark option from preferred browser setting
</script>

