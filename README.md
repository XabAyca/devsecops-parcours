# Parcours DevSecOps

Formation DevSecOps condensée en 12 semaines, pour développeurs expérimentés.
Adaptée de la [formation de Stéphane Robert](https://www.stephane-robert.info/docs/devops).

Site : https://xabayca.github.io/devsecops-parcours/

- Site statique [VitePress](https://vitepress.dev), sans base de données.
- La progression (étapes cochées, semaines terminées) est enregistrée dans le `localStorage` du navigateur.
- Déployé sur GitHub Pages par `.github/workflows/deploy.yml` à chaque push sur `main`.

## Développer en local

```bash
npm ci
npm run dev      # http://localhost:5173/devsecops-parcours/
npm run build    # génère docs/.vitepress/dist
```

## Structure

| Chemin | Contenu |
| --- | --- |
| `docs/index.md` | Page d'accueil (programme et progression) |
| `docs/semaines/s01.md` … `s12.md` | Une page par semaine |
| `docs/memo.md` | Mémo des outils |
| `docs/.vitepress/theme/weeks.ts` | Liste des semaines (titres, blocs, outils) |
| `docs/.vitepress/theme/store.ts` | Progression dans `localStorage` |
| `docs/.vitepress/theme/components/` | Composants : `Task`, `Brief`, `WeekDone`, `Diagram`, `Home` |
| `docs/.vitepress/theme/diagrams/` | Schémas SVG |

Dans une page, une case à cocher s'écrit `<Task id="s04-1">Texte</Task>` (identifiant unique).
