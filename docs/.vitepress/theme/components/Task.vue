<script setup lang="ts">
import { computed } from 'vue'
import { isTaskDone, toggleTask } from '../store'

const props = defineProps<{ id: string }>()
const done = computed(() => isTaskDone(props.id))
</script>

<template>
  <label class="task" :class="{ done }">
    <input type="checkbox" :checked="done" @change="toggleTask(id)" />
    <span class="task-text"><slot /></span>
  </label>
</template>

<style scoped>
.task {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 10px 14px;
  margin: 8px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}
.task:hover { border-color: var(--vp-c-brand-2); }
.task input {
  margin-top: 4px;
  width: 18px;
  height: 18px;
  accent-color: var(--vp-c-brand-1);
  flex-shrink: 0;
  cursor: pointer;
}
.task.done {
  background: var(--vp-c-brand-soft);
  border-color: transparent;
}
.task.done .task-text { color: var(--vp-c-text-2); }
</style>
