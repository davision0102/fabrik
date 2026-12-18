---
name: add-page
description: Créer une nouvelle page (route) dans l'app, et l'ajouter au menu s'il existe. À utiliser quand on demande une page, un écran, une route ou une section accessible par URL.
---

# Ajouter une page

Le routing est fait par TanStack Router à partir des fichiers de `src/routes/`.

## Étapes

1. **Créer le fichier** dans `src/routes/`. Le nom du fichier donne l'URL :
   - `src/routes/pricing.tsx` → `/pricing`
   - `src/routes/blog/index.tsx` → `/blog`
   - `src/routes/blog/$slug.tsx` → `/blog/:slug` (paramètre)

2. **Partir de ce modèle** :

   ```tsx
   import { createFileRoute } from '@tanstack/react-router'

   export const Route = createFileRoute('/pricing')({
     component: PricingPage,
   })

   function PricingPage() {
     return (
       <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
         <p className="text-sm font-medium text-brand">Tarifs</p>
         <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
           Titre de la page
         </h1>
         <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
           Phrase d'introduction.
         </p>
       </section>
     )
   }
   ```

   Le chemin passé à `createFileRoute` doit correspondre au fichier. Le serveur de dev régénère `src/routeTree.gen.ts` tout seul : ne pas l'éditer à la main.

3. **Mettre les textes dans les deux langues** : le site est bilingue. Ajoute une section dans `src/i18n/fr.ts` (par exemple `pricing: { eyebrow, title, intro }`) et la même dans `src/i18n/en.ts`, puis dans la page :

   ```tsx
   const { t } = useI18n() // import { useI18n } from '@/i18n/context'
   // …
   <h1>{t.pricing.title}</h1>
   ```

4. **Relier la page** : le starter n'a pas de menu au départ (`src/routes/__root.tsx` est vide à dessein).
   - Si un en-tête avec menu existe déjà, ajoute le lien à côté des autres `<Link>`.
   - Sinon, demande à l'utilisateur s'il veut un menu. S'il dit oui, crée l'en-tête dans `__root.tsx` (logo ou nom du site via `site.name`, liens `<Link>`, et déplace-y les boutons thème et langue qui flottent en haut à droite). Les libellés vont dans une section `nav` de `fr.ts` et `en.ts`.
   - Si la page remplace la page de départ « Let's design », modifie directement `src/routes/index.tsx`.

5. **Vérifier** : `npm run build` (les liens vers une route inexistante cassent le build, c'est voulu), puis ouvrir la page en clair et en sombre, en français et en anglais.

## À respecter

- Garder la largeur `max-w-6xl` et les marges `px-4 sm:px-6` pour aligner avec le reste du site.
- Couleurs uniquement via les tokens du thème (voir le skill `design-system`).
