<script setup lang="ts">
// The project mark and eight modules, one per skill, on the request line. Decoration only. Inline, because every module moves by itself.
import modules from './art/modules.svg?raw';
</script>

<template>
  <div class="module-row" data-seen aria-hidden="true" v-html="modules" />
</template>
