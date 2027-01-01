<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, watch, watchEffect } from 'vue';
import { useData, useRoute, withBase } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import LocaleSwitcher from './LocaleSwitcher.vue';
import SiteFooter from './SiteFooter.vue';
import { startMotion } from './motion.mjs';
import { syncDocumentLocale } from './sync-document-locale.mjs';

const { lang, dir, frontmatter } = useData();

if (typeof document !== 'undefined') {
  watchEffect(() => {
    syncDocumentLocale(document.documentElement, { lang: lang.value, dir: dir.value });
  });
}

// Every page has its own lines and buttons, so motion starts again after each navigation.
const route = useRoute();
let stopMotion = () => {};
const restartMotion = () => nextTick(() => {
  stopMotion();
  stopMotion = startMotion();
});
onMounted(restartMotion);
watch(() => route.path, restartMotion, { flush: 'post' });
onBeforeUnmount(() => stopMotion());
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-content-before>
      <LocaleSwitcher class="locale-switcher-desktop" />
    </template>
    <template #nav-screen-content-before>
      <LocaleSwitcher class="locale-switcher-mobile" />
    </template>
    <template #home-hero-image>
      <picture v-if="frontmatter.hero?.image">
        <source media="(prefers-reduced-motion: no-preference)" :srcset="withBase(frontmatter.hero.image.src) + '#draw'">
        <img class="VPImage image-src" :src="withBase(frontmatter.hero.image.src)" :alt="frontmatter.hero.image.alt">
      </picture>
    </template>
    <template #layout-bottom>
      <SiteFooter />
    </template>
  </DefaultTheme.Layout>
</template>

<style scoped>
/* The shared footer also serves documentation pages with a sidebar. */
:deep(.VPFooter) {
  display: none;
}
</style>
