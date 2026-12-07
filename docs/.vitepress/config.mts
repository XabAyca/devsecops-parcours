import { defineConfig } from 'vitepress'
import { WEEKS, BLOCS } from './theme/weeks'

const sidebarGroups = Object.entries(BLOCS).map(([key, label]) => ({
  text: label,
  items: WEEKS.filter(w => w.bloc === key).map(w => ({ text: `${w.label} · ${w.title}`, link: `/semaines/${w.id}` })),
}))

export default defineConfig({
  lang: 'fr-FR',
  title: 'Parcours DevSecOps',
  description: 'Formation DevSecOps condensée en 12 semaines pour développeurs expérimentés',
  base: '/devsecops-parcours/',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%230f766e'/><path d='M9 16.5l4.5 4.5L23 11.5' stroke='white' stroke-width='3' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>" }],
  ],
  themeConfig: {
    nav: [
      { text: 'Programme', link: '/' },
      { text: 'Semaines', link: '/semaines/s01', activeMatch: '/semaines/' },
      { text: 'Mémo', link: '/memo' },
    ],
    sidebar: {
      '/semaines/': [{ text: 'Accueil', items: [{ text: 'Programme et progression', link: '/' }] }, ...sidebarGroups, { text: 'Référence', items: [{ text: 'Mémo des outils', link: '/memo' }] }],
      '/memo': [{ text: 'Accueil', items: [{ text: 'Programme et progression', link: '/' }] }, ...sidebarGroups, { text: 'Référence', items: [{ text: 'Mémo des outils', link: '/memo' }] }],
    },
    outline: { level: [2, 3], label: 'Sur cette page' },
    docFooter: { prev: 'Semaine précédente', next: 'Semaine suivante' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
          modal: {
            noResultsText: 'Aucun résultat pour',
            resetButtonTitle: 'Effacer',
            footer: { selectText: 'choisir', navigateText: 'naviguer', closeText: 'fermer' },
          },
        },
      },
    },
    darkModeSwitchLabel: 'Thème',
    lightModeSwitchTitle: 'Passer en clair',
    darkModeSwitchTitle: 'Passer en sombre',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Haut de page',
    langMenuLabel: 'Langue',
    socialLinks: [{ icon: 'github', link: 'https://github.com/XabAyca/devsecops-parcours' }],
  },
})
