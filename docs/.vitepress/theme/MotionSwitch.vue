<script setup lang="ts">
// The one visible stop for the wallpaper that moves by itself (WCAG 2.2.2). motion.mjs gives it its behaviour;
// without script, or with reduced motion, nothing moves and the button stays hidden.
import { computed } from 'vue';
import { useData } from 'vitepress';

const { lang } = useData();
const labels: Record<string, [string, string]> = {
  en: ['Pause motion', 'Play motion'],
  fa: ['توقف حرکت', 'ادامهٔ حرکت'],
  fr: ['Arrêter le mouvement', 'Reprendre le mouvement'],
  ja: ['動きを止める', '動きを再開'],
  zh: ['暂停动画', '播放动画']
};
const pair = computed(() => labels[lang.value.slice(0, 2)] ?? labels.en);
</script>

<template>
  <button class="motion-switch" type="button" hidden :data-pause="pair[0]" :data-play="pair[1]">{{ pair[0] }}</button>
</template>
