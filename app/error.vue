<style lang="scss">

</style>

<template>
  <NuxtLayout>
  <div class="center">
    <h1>{{ error.status }}</h1>
    <NuxtLink :to="home">Go back home</NuxtLink>
  </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const route = useRoute();
const collection = useCollection(route.path);

const home = computed(() => `${collection.value.prefix}/${collection.value.lang === 'en' ? 'welcome' : 'velkommen'}`)


const props = defineProps<{ error: NuxtError }>()
</script>

