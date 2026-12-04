<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { isWeekDone, toggleWeek } from '../store'
import { WEEKS, weekLink } from '../weeks'

const { frontmatter } = useData()
const id = computed<string>(() => frontmatter.value.week)
const done = computed(() => isWeekDone(id.value))
const next = computed(() => {
  const i = WEEKS.findIndex(w => w.id === id.value)
  return WEEKS[i + 1]
})
</script>

<template>
  <div class="week-done" :class="{ done }">
    <div class="msg">
      <strong v-if="!done">Tu as fini le lab et l'auto-évaluation ?</strong>
      <strong v-else>Semaine terminée, bravo.</strong>
      <span v-if="done && next">
        Suite : <a :href="withBase(weekLink(next))">Semaine {{ next.num }} — {{ next.title }}</a>
      </span>
      <span v-else-if="done">Tu as terminé tout le parcours.</span>
    </div>
    <button @click="toggleWeek(id)">
      {{ done ? 'Marquer comme non terminée' : 'Marquer la semaine comme terminée' }}
    </button>
  </div>
</template>

<style scoped>
.week-done {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin: 40px 0 8px;
  padding: 18px 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}
.week-done.done { background: var(--vp-c-brand-soft); border-color: transparent; }
.msg { display: flex; flex-direction: column; gap: 4px; }
button {
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  transition: background-color 0.2s;
}
button:hover { background: var(--vp-c-brand-2); }
.done button {
  background: transparent;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}
</style>
