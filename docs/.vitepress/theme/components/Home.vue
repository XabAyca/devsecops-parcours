<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { WEEKS, BLOCS, weekLink } from '../weeks'
import { progress, weekStatus, resetProgress } from '../store'
import Diagram from './Diagram.vue'

const doneCount = computed(() => WEEKS.filter(w => progress.weeks[w.id]).length)
const pct = computed(() => Math.round((doneCount.value / WEEKS.length) * 100))
const nextWeek = computed(() => WEEKS.find(w => !progress.weeks[w.id]))
const groups = computed(() =>
  Object.entries(BLOCS).map(([key, label]) => ({ key, label, weeks: WEEKS.filter(w => w.bloc === key) })),
)
const labels = { done: 'Terminée', doing: 'En cours', todo: 'À faire' }

function reset() {
  if (confirm('Effacer toute ta progression enregistrée dans ce navigateur ?')) resetProgress()
}
</script>

<template>
  <div class="home">
    <section class="hero">
      <p class="kicker">12 semaines · 2 à 3 h par semaine · un seul projet fil rouge</p>
      <h1>Parcours <span class="brand">DevSecOps</span></h1>
      <p class="lead">
        Une version condensée de la formation de Stéphane Robert, écrite pour un développeur expérimenté :
        l'essentiel de chaque notion, un lab concret par semaine, et rien de répété.
      </p>

      <div class="progress-card">
        <div class="progress-head">
          <span><strong>{{ doneCount }}</strong> / {{ WEEKS.length }} semaines terminées</span>
          <span class="pct">{{ pct }} %</span>
        </div>
        <div class="bar"><div class="fill" :style="{ width: pct + '%' }" /></div>
        <div class="actions">
          <a v-if="nextWeek" class="btn primary" :href="withBase(weekLink(nextWeek))">
            {{ doneCount === 0 ? 'Commencer' : 'Reprendre' }} : semaine {{ nextWeek.num }} — {{ nextWeek.title }}
          </a>
          <span v-else class="finished">Parcours terminé. Bravo !</span>
          <a class="btn" :href="withBase('/memo')">Mémo des outils</a>
        </div>
      </div>
    </section>

    <section class="how">
      <div class="how-card">
        <div class="how-time">≈ 45 min</div>
        <h3>Lire</h3>
        <p>L'essentiel de la semaine, sans redites, avec un lien « Pour creuser » vers la page d'origine.</p>
      </div>
      <div class="how-card">
        <div class="how-time">≈ 1 h 30</div>
        <h3>Pratiquer</h3>
        <p>Un lab qui fait évoluer le même projet, <code>notes-api</code>, jusqu'à un dépôt sécurisé de bout en bout.</p>
      </div>
      <div class="how-card">
        <div class="how-time">≈ 10 min</div>
        <h3>Vérifier</h3>
        <p>Une checklist à cocher et trois questions d'auto-évaluation, réponses incluses.</p>
      </div>
    </section>

    <section>
      <Diagram name="roadmap" caption="Feuille de route · 12 semaines, 5 blocs" />
    </section>

    <section v-for="g in groups" :key="g.key" class="group">
      <h2>{{ g.label }}</h2>
      <div class="weeks">
        <a v-for="w in g.weeks" :key="w.id" class="week" :class="weekStatus(w.id)" :href="withBase(weekLink(w))">
          <div class="week-top">
            <span class="num">S{{ w.num }}</span>
            <span class="badge" :class="weekStatus(w.id)">{{ labels[weekStatus(w.id)] }}</span>
          </div>
          <div class="week-title">{{ w.title }}</div>
          <div class="week-learn">{{ w.learn }}</div>
          <div class="week-tools">{{ w.tools }}</div>
        </a>
      </div>
    </section>

    <footer class="home-foot">
      <p>
        Ta progression est enregistrée uniquement dans ce navigateur (localStorage) : rien n'est envoyé nulle part.
        <button class="link" @click="reset">Réinitialiser</button>
      </p>
      <p>
        Contenu adapté de la <a href="https://www.stephane-robert.info/docs/devops" target="_blank" rel="noopener">formation DevSecOps de Stéphane Robert</a>.
      </p>
    </footer>
  </div>
</template>

<style scoped>
.home { max-width: 1040px; margin: 0 auto; padding: 48px 24px 64px; }
.hero { text-align: center; max-width: 760px; margin: 0 auto 48px; }
.kicker {
  display: inline-block;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 4px 12px;
  border-radius: 999px;
  margin: 0 0 16px;
}
h1 { font-size: 48px; line-height: 1.1; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 16px; }
.brand { color: var(--vp-c-brand-1); }
.lead { font-size: 18px; line-height: 1.6; color: var(--vp-c-text-2); margin: 0 auto 32px; }

.progress-card {
  text-align: left;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 20px 24px;
  background: var(--vp-c-bg-soft);
}
.progress-head { display: flex; justify-content: space-between; font-size: 15px; }
.pct { color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.bar { height: 10px; border-radius: 999px; background: var(--vp-c-divider); margin: 12px 0 18px; overflow: hidden; }
.fill { height: 100%; background: var(--vp-c-brand-1); border-radius: 999px; transition: width 0.4s ease; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.btn {
  display: inline-block;
  padding: 9px 18px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: border-color 0.2s, background-color 0.2s;
}
.btn:hover { border-color: var(--vp-c-brand-2); }
.btn.primary { background: var(--vp-c-brand-1); border-color: transparent; color: var(--vp-c-white); }
.btn.primary:hover { background: var(--vp-c-brand-2); }
.finished { font-weight: 600; color: var(--vp-c-brand-1); }

.how { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 16px; }
.how-card { border: 1px solid var(--vp-c-divider); border-radius: 14px; padding: 20px; }
.how-time { font-size: 13px; font-weight: 600; color: var(--vp-c-brand-1); }
.how-card h3 { margin: 6px 0 6px; font-size: 18px; font-weight: 600; }
.how-card p { margin: 0; font-size: 14px; line-height: 1.55; color: var(--vp-c-text-2); }

.group h2 { font-size: 20px; font-weight: 600; margin: 40px 0 14px; padding-top: 0; border-top: none; }
.weeks { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 14px; }
.week {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
}
.week:hover { border-color: var(--vp-c-brand-2); transform: translateY(-2px); box-shadow: var(--vp-shadow-2); }
.week.done { background: var(--vp-c-brand-soft); border-color: transparent; }
.week-top { display: flex; justify-content: space-between; align-items: center; }
.num { font-size: 13px; font-weight: 700; color: var(--vp-c-text-3); }
.week-title { font-size: 16px; font-weight: 600; line-height: 1.35; }
.week-learn { font-size: 13.5px; line-height: 1.5; color: var(--vp-c-text-2); }
.week-tools { font-size: 12.5px; color: var(--vp-c-text-3); margin-top: auto; padding-top: 4px; }

.home-foot { margin-top: 56px; padding-top: 20px; border-top: 1px solid var(--vp-c-divider); font-size: 13.5px; color: var(--vp-c-text-3); text-align: center; }
.home-foot p { margin: 6px 0; }
.home-foot a { color: var(--vp-c-brand-1); }
.link { color: var(--vp-c-brand-1); text-decoration: underline; font-size: inherit; margin-left: 4px; }

@media (max-width: 720px) {
  h1 { font-size: 36px; }
  .how { grid-template-columns: 1fr; }
}
</style>
