import { reactive, watch } from 'vue'

// Progression enregistrée dans le navigateur (localStorage), rien n'est envoyé.
const KEY = 'devsecops-parcours:v1'

interface State {
  weeks: Record<string, boolean>
  tasks: Record<string, boolean>
}

const empty = (): State => ({ weeks: {}, tasks: {} })

function load(): State {
  if (typeof window === 'undefined') return empty()
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? { ...empty(), ...JSON.parse(raw) } : empty()
  } catch {
    return empty()
  }
}

export const progress = reactive<State>(empty())
let started = false

export function initProgress() {
  if (started || typeof window === 'undefined') return
  started = true
  Object.assign(progress, load())
  watch(progress, (v) => {
    try { window.localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* stockage indisponible */ }
  }, { deep: true })
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) Object.assign(progress, load())
  })
}

export const isWeekDone = (id: string) => !!progress.weeks[id]
export const toggleWeek = (id: string) => { progress.weeks[id] = !progress.weeks[id] }
export const isTaskDone = (id: string) => !!progress.tasks[id]
export const toggleTask = (id: string) => { progress.tasks[id] = !progress.tasks[id] }

export function weekStatus(id: string): 'done' | 'doing' | 'todo' {
  if (progress.weeks[id]) return 'done'
  return Object.keys(progress.tasks).some(k => k.startsWith(id + '-') && progress.tasks[k]) ? 'doing' : 'todo'
}

export function resetProgress() {
  progress.weeks = {}
  progress.tasks = {}
}
