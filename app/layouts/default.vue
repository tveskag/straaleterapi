<style scoped lang="scss">
.main {
  min-height: 100vh;
}

</style>

<template>
  <div
    :class="domain"
  >
    <div class="main background-bottom">
      <NuxtRouteAnnouncer />
      <NavBar :lang="lang"/>
      <div class="background-top">
        <slot />
      </div>
    </div>
    <Footer v-if="footer" :footer="footer" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const collection = useCollection(route.path);

const lang = computed(() => collection.value.lang)
const domain = computed(() => collection.value.name);

const { data: cms } = await useAsyncData(
  computed(() => `cms-${domain.value}`),
  () => queryCollection('cms')
    .where('stem', '=', `db/cms/${domain.value}`)
    .first()
);

const footer = computed(() => cms.value.meta.footer)
</script>
