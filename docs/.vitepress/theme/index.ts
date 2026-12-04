import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { onMounted, watch } from 'vue'
import { progress, initProgress, weekStatus } from './store'
import { WEEKS } from './weeks'
import Home from './components/Home.vue'
import Task from './components/Task.vue'
import Brief from './components/Brief.vue'
import WeekDone from './components/WeekDone.vue'
import Diagram from './components/Diagram.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('Task', Task)
    app.component('Brief', Brief)
    app.component('WeekDone', WeekDone)
    app.component('Diagram', Diagram)
  },
  setup() {
    onMounted(() => {
      initProgress()
      // Expose le statut de chaque semaine sur <html> : le CSS coche le menu latéral.
      watch(progress, () => {
        for (const w of WEEKS) document.documentElement.setAttribute(`data-${w.id}`, weekStatus(w.id))
      }, { deep: true, immediate: true })
    })
  },
} satisfies Theme
