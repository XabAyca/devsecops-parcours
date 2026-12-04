<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { weekStatus } from '../store'

defineProps<{ objectif: string; livrable: string; temps?: string }>()
const { frontmatter } = useData()
const status = computed(() => weekStatus(frontmatter.value.week))
const labels = { done: 'Terminée', doing: 'En cours', todo: 'À faire' }
</script>

<template>
  <div class="brief">
    <div class="cell">
      <div class="k">Objectif</div>
      <div class="v">{{ objectif }}</div>
    </div>
    <div class="cell">
      <div class="k">Livrable</div>
      <div class="v">{{ livrable }}</div>
    </div>
    <div class="cell small">
      <div class="k">Temps</div>
      <div class="v">{{ temps || '≈ 2 h 30' }}</div>
    </div>
    <div class="cell small">
      <div class="k">Statut</div>
      <div class="v"><span class="badge" :class="status">{{ labels[status] }}</span></div>
    </div>
  </div>
</template>

<style scoped>
.brief {
  display: grid;
  grid-template-columns: 2fr 2fr 1fr 1fr;
  gap: 1px;
  margin: 20px 0 28px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-divider);
}
.cell { background: var(--vp-c-bg-soft); padding: 12px 16px; }
.k {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-3);
}
.v { font-size: 14px; line-height: 1.5; margin-top: 4px; }
@media (max-width: 720px) {
  .brief { grid-template-columns: 1fr 1fr; }
  .cell:not(.small) { grid-column: span 2; }
}
</style>
