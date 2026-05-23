<style scoped lang="scss">
.nav-wrapper {
  margin-left: 1rem;
}
.nav-item {

}
.active > * {
  color: var(--base-color);
}
</style>

<template>
  <div class="header-wrapper">
    <a id="logo" href="/"></a>
    <nav class="nav-wrapper col">
      <template v-for="nav in navs">
        <span v-if="nav.active"> > </span>
        <div class="nav-item">
          <div
            :class="nav.active ? 'active' : ''"
          >
            <NuxtLink :to="nav.path">
              {{ nav.title }}
            </NuxtLink>
          </div>
          <template v-if="nav.children && nav.active">
            <AsideNav :navs="nav.children" />
          </template>
        </div>
      </template>
    </nav>
  </div>
</template>

<script setup lang="ts">
type NavigationItem = {
  title: string,
  path: string,
  children?: NavigationItem,
}
defineProps<{
  navs: NavigationItem[],
  levels?: number,
}>()
</script>

