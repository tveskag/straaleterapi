<style scoped lang="scss">
footer {
  display: grid;
  grid-template:
    "a b c" auto
    "d d d" auto / 0.9fr 1.2fr 0.9fr;
  
  background: var(--base-color);
  font-family: 'DM Sans', sans-serif;
  color: var(--text-color-dark);
  a {
    color: var(--text-color-dark);
  }
  span {
    margin: 0.2rem 0;
    font-size: 1.14rem;
    font-weight: 200;
  }
}

.center {
  flex: 1;
}
.column {
  margin: 2rem;
}

.contact {
  margin-bottom: 1rem;
}
.logos {
  flex: 1;
  align-content: end;
}
.left {
  text-align: left;
}
.title {
  font-size: 1.3rem;
  font-weight: 800;
}
.slogan {
  margin-top: 2rem;
}

</style>

<template>
  <footer class="col">
    <div v-if="footer.left" class="column align-left col">
      <span class="current-domain">{{ footer.left.domain }}</span>
      <a target="_blank"
        rel="noopener"
        :href="footer.left.availability.url"
        :title="footer.left.availability.title">
          {{ footer.left.availability.title }}
      </a>
    </div>
    <div class="column align-center col">
      <span class="title">{{ footer.center.title }}</span>
      <template v-for="sub in footer.center.subtitles"> 
        <span>{{ sub }}</span>
      </template>
      <span class="slogan">{{ footer.center.slogan }}</span>
    </div>
    <div v-if="footer.right" class="column align-right col">
      <span class="contact">{{ footer.right.contact.title }}</span>
      <a target="_blank"
        rel="noopener"
        :href="`mailto:${footer.right.contact.mail}`"
        :title="footer.right.contact.mail">
          {{ footer.right.contact.mail }}
      </a>
      <div class="logos">
        <span>{{ footer.right.socials.title }}</span>
        <template v-for="social in footer.right.socials.places">
          <!-- logo here -->
        </template>
      </div>
    </div>
    <div class="bottom" v-if="footer.bottom">
      <span class="latest-update">Latest update: </span>
      <span> Date of update </span>
      <span>Website by Asger Viggo Korreman Nielsen</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
defineProps<{
  logo?: string,
  footer: FooterContent,
}>()
</script>
