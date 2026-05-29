<template >
  <div>
    <SplashPage :lang="'dk'" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: {
    name: 'splash-layout',
    props: {
      lang: 'dk'
    }
  }
})
</script>
