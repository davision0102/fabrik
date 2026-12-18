/**
 * Textes du site en français (langue de référence).
 * Toute nouvelle clé ajoutée ici doit aussi être ajoutée dans en.ts :
 * TypeScript signale celles qui manquent.
 */
export const fr = {
  languages: { label: 'Langue', fr: 'Français', en: 'English' },
  theme: {
    toDark: 'Passer en thème sombre',
    toLight: 'Passer en thème clair',
  },
  start: {
    title: 'Let’s design.',
    text: 'Cette page est vide, et c’est voulu. Décris ton premier écran à ton assistant IA\u00a0: il le construit ici.',
    exampleLabel: 'Par exemple',
    example:
      '«\u00a0Remplace cette page par une page d’accueil avec un titre, une phrase d’intro et trois cartes.\u00a0»',
  },
  ui: {
    eyebrow: 'Composants',
    title: 'La boîte à outils',
    intro:
      'Tous les composants disponibles, en clair et en sombre. Pour en ajouter un, demande-le simplement à ton assistant IA («\u00a0ajoute un composant Tabs\u00a0») ou lance',
    command: 'npx shadcn@latest add <nom>',
    buttons: {
      default: 'Par défaut',
      secondary: 'Secondaire',
      outline: 'Contour',
      ghost: 'Fantôme',
      destructive: 'Supprimer',
      link: 'Lien',
    },
    badges: { new: 'Nouveau', draft: 'Brouillon', error: 'Erreur' },
    fields: { email: 'ton@email.com', idea: 'Décris ton idée…' },
    dialog: {
      open: 'Ouvrir la fenêtre',
      title: 'Nouveau projet',
      description: 'Donne un nom à ton projet pour commencer.',
      placeholder: 'mon-super-projet',
      cancel: 'Annuler',
      create: 'Créer',
    },
    cards: {
      plans: ['Starter', 'Pro', 'Équipe'],
      description: 'Exemple de carte de contenu.',
      price: (amount: number) => `${amount} €`,
      perMonth: '/mois',
      choose: 'Choisir',
    },
  },
  notFound: {
    title: 'Cette page n’a pas encore été fabriquée.',
    text: 'L’adresse est peut-être mal écrite, ou la page a été déplacée.',
    back: 'Retour à l’accueil',
  },
}

export type Dictionary = typeof fr
