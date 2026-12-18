# AGENTS.md

Instructions pour les assistants IA (Claude Code, Codex, Cursor, Copilot…) qui travaillent dans ce projet.
Format ouvert : https://agents.md

## Le projet

Le public visé comprend des designers et des personnes qui ne codent pas : explique simplement ce que tu fais, sans jargon, et propose de vérifier le rendu dans le navigateur.

Fabrik est un starter React : une base propre pour lancer un site, une app ou un prototype.
Il démarre volontairement vide : une page « Let's design » (`src/routes/index.tsx`), sans en-tête, menu ni pied de page. Le premier écran demandé remplace cette page ; l'en-tête et le menu s'ajoutent dans `src/routes/__root.tsx` quand le projet en a besoin.
Le nom et les liens du projet sont centralisés dans `src/config/site.ts`. Le site est bilingue (français et anglais, sélecteur FR / EN en haut à droite) : tous les textes visibles sont dans `src/i18n/fr.ts` et `src/i18n/en.ts`.

## Stack

- React 19 + TypeScript (strict)
- Vite 8
- Tailwind CSS 4 (configuration dans `src/index.css`, pas de `tailwind.config`)
- shadcn/ui sur Base UI (`@base-ui/react`), icônes `lucide-react`
- TanStack Router, routes générées depuis les fichiers
- Vitest + Testing Library

## Commandes

| Commande         | Rôle                                       |
| ---------------- | ------------------------------------------ |
| `npm run dev`    | serveur de développement (localhost:5173)  |
| `npm run build`  | vérification TypeScript + build production |
| `npm run lint`   | ESLint                                     |
| `npm run format` | Prettier (trie aussi les classes Tailwind) |
| `npm test`       | tests Vitest                               |

Avant de dire qu'une tâche est finie : `npm run lint`, `npm test` et `npm run build` doivent passer.

## Structure

```
src/
  config/site.ts      identité du projet (nom, liens)
  i18n/               textes du site : fr.ts (référence), en.ts, sélecteur de langue
  routes/             une page = un fichier (TanStack Router)
  components/         composants de l'app
  components/ui/      composants shadcn — générés, modifiables
  components/not-found.tsx  page 404
  hooks/              hooks React réutilisables
  lib/utils.ts        cn() pour fusionner les classes
  index.css           thème : couleurs, polices, rayons
.agents/skills/       skills (recettes pas à pas) — .claude/skills pointe ici
```

## Conventions

- **Imports** : toujours via l'alias `@/` (`@/components/ui/button`).
- **Pages** : un fichier dans `src/routes/` ; ne jamais modifier `src/routeTree.gen.ts`, il est régénéré automatiquement.
- **Couleurs** : uniquement les tokens du thème (`bg-background`, `text-muted-foreground`, `text-brand`…), jamais de couleurs Tailwind brutes (`bg-blue-500`) ni d'hexadécimal. Le mode sombre en dépend.
- **Composants UI** : ajouter avec `npx shadcn@latest add <nom>`, puis l'exposer sur la page `/ui`.
- **Liens** : `<Link>` de TanStack Router pour la navigation interne, `<a>` pour l'externe.
- **Textes** : jamais écrits en dur dans les composants. Ajoute chaque texte dans `src/i18n/fr.ts` **et** `src/i18n/en.ts` (TypeScript signale une traduction manquante), puis lis-le avec `const { t } = useI18n()`. Le nom du projet vient de `site.name`.
- **Simplicité** : pas de nouvelle dépendance sans raison claire, pas de fichiers inutiles.

## Skills disponibles

Recettes dans `.agents/skills/` — lis la bonne avant de commencer :

- `add-page` — créer une nouvelle page (et un menu si le projet en a besoin)
- `add-component` — installer un composant shadcn/ui
- `design-system` — couleurs, polices et règles visuelles du thème
- `rebrand` — renommer le projet et changer son identité
- `add-test` — écrire un test Vitest + Testing Library
- `add-form` — formulaire avec validation (react-hook-form + zod)
- `fetch-data` — charger des données d'une API
- `deploy` — mettre le site en ligne (GitHub Pages déjà configuré)
- `from-figma` — intégrer une maquette (lien Figma, capture) fidèlement
- `polish-ui` — passe de finition : états, responsive, mode sombre, accessibilité
- `add-motion` — animations utiles, bonnes durées, respect de reduced-motion

Skills design de la communauté (en anglais, licence d'origine dans leur dossier) :

- `impeccable` — concevoir, critiquer, peaufiner une interface (Paul Bakaus)
- `web-design-guidelines` — audit contre les Web Interface Guidelines de Vercel
- `unslop` — retirer le « look IA » d'une interface (Damir Sokolovsky, CC BY 4.0)
- `emil-design-eng` — finition et détails d'interface (Emil Kowalski)
- `apple-design` — approche d'Apple adaptée au web : mouvement, matières, typo (Emil Kowalski)
- `break-ui` — tester l'interface avec des contenus extrêmes (Emil Kowalski)

Ces skills sont génériques : les conventions de ce fichier passent avant les leurs (tokens du thème, textes dans `src/i18n/`, composants shadcn). Ne modifie pas leurs fichiers, sauf pour les mettre à jour depuis leur source.

## Outils MCP

`.mcp.json` déclare le serveur MCP shadcn : il permet de chercher et d'installer des composants depuis le registre shadcn.
