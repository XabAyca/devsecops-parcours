<script setup lang="ts">
import { computed } from 'vue'

const svgs = import.meta.glob('../diagrams/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const props = defineProps<{ name: string; caption?: string }>()
const svg = computed(() => svgs[`../diagrams/${props.name}.svg`] ?? '')
</script>

<template>
  <figure class="diagram">
    <div class="svg" v-html="svg" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.diagram {
  margin: 24px 0;
  padding: 12px 8px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
}
.svg :deep(svg) { width: 100%; height: auto; display: block; font-family: var(--vp-font-family-base); }
figcaption {
  text-align: center;
  font-size: 13px;
  color: var(--vp-c-text-3);
  margin-top: 4px;
}
</style>
