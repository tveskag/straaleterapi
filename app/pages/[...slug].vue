<style scoped lang="scss">
aside {
  min-width: 26rem;
}
main {
  margin: 1.2rem 3rem 1.2rem 1.5rem;
}
section {
  margin-top: 1.2rem;
}

h1 {
  text-transform: uppercase;
}

.container {
  padding: 2rem 0;
  min-height: 100%;
}

</style>

<template>
  <div v-if="page" class="row container">
    <aside v-if="aside.length && page.navigation">
      <AsideNav :navs="aside" />
    </aside>
    <main class="col">
      <Breadcrumbs v-if="breadcrumbs && page.navigation" :crumbs="breadcrumbs" />
      <section>
        <ContentRenderer :value="page" />
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { findPageBreadcrumb, findPageChildren } from '@nuxt/content/utils';

const getAside = (navi: NavigationItem, first: string) =>
  makeNavLogic(findPageChildren(navi, first))

const getBreadcrumbs = (navi: NavigationItem, path: string, start: number) =>
  findPageBreadcrumb(navi, path).slice(start)


const route = useRoute();
const collection = useCollection(route.path);

const { data: page } = await useAsyncData(
  computed(() => `${collection.value.name}-${route.path}`),
  () => queryCollection(collection.value.name).path(route.path).first()
);

const { data: navigation } = await useAsyncData(
  `navigation-${route.path}`,
  () => queryCollectionNavigation(collection.value.name)
);

const aside = computed(() => getAside(navigation.value, collection.value.first))
const breadcrumbs = computed(() => getBreadcrumbs(navigation.value, `${route.path}/`, collection.value.prefix.split("/").length - 1))

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `Content not found for ${collection.value.name}`,
    fatal: true,
  })
}
</script>
