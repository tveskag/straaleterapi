<style scoped lang="scss">
.nav-wrapper {
  margin-left: 1rem;
}
.nav-item {
  //margin: rem 0.1rem;
  justify-content: space-between;
  align-items: center;

  &:hover > .nav-item {
    //background: var(--text-hover)
    background: var(--text-hover);
    color: var(--base-color);
  }

  //&:hover {
  //  border-left: solid var(--text-hover) 0.2rem;
  //}

  .router-link-active {
    border-left: solid var(--base-color) 0.2rem;
  }
}
.router-link-active > * {
  color: var(--base-color);
}

a {
  font-size: 0.9rem;
  font-weight: 300;
}

.nav-link {
  flex-grow: 1;
  height: 100%;
  padding: 0.6rem 0.9rem;
}
.link-content {
  width: 100%;
  height: 100%;
}

.caret {
  cursor: pointer;
  width: 2rem;
  margin: 0 0.6rem;
  font-size: 1.2rem;
  &::before {
    content: "›";
  } 
}
.down-caret {
  &::before {
    content: "⌵";
  } 
}
</style>

<template>
  <div class="header-wrapper">
    <nav class="nav-wrapper col">
      <template v-for="nav in openState">
        <div class="nav-item row">
          <NuxtLink class="nav-link" :to="nav.path">
            <div class="link-content">
              {{ nav.title }}
            </div>
          </NuxtLink>
          <span
            v-if="nav.children"
            class="caret center"
            @click="nav.active = !nav.active"
            :class="{'down-caret': nav.active}"
          ></span>
        </div>
        <template v-if="nav.children && nav.active">
          <AsideNav :navs="nav.children" />
        </template>
      </template>
    </nav>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  navs: NavigationItem[],
}>()

const route = useRoute();

const openState = ref(decorateActive(props.navs, route.path));
watch(route, val => {
  openState.value = decorateActive(props.navs, route.path)
});

</script>

