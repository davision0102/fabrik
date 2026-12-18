import type { Dictionary } from './fr'

/** Textes du site en anglais. Mêmes clés que fr.ts. */
export const en: Dictionary = {
  languages: { label: 'Language', fr: 'Français', en: 'English' },
  theme: {
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
  },
  start: {
    title: 'Let’s design.',
    text: 'This page is empty on purpose. Describe your first screen to your AI assistant: it builds it right here.',
    exampleLabel: 'For example',
    example:
      '“Replace this page with a home page: a title, a short intro and three cards.”',
  },
  ui: {
    eyebrow: 'Components',
    title: 'The toolbox',
    intro:
      'Every available component, in light and dark mode. To add one, just ask your AI assistant (“add a Tabs component”) or run',
    command: 'npx shadcn@latest add <name>',
    buttons: {
      default: 'Default',
      secondary: 'Secondary',
      outline: 'Outline',
      ghost: 'Ghost',
      destructive: 'Delete',
      link: 'Link',
    },
    badges: { new: 'New', draft: 'Draft', error: 'Error' },
    fields: { email: 'you@email.com', idea: 'Describe your idea…' },
    dialog: {
      open: 'Open the dialog',
      title: 'New project',
      description: 'Give your project a name to get started.',
      placeholder: 'my-great-project',
      cancel: 'Cancel',
      create: 'Create',
    },
    cards: {
      plans: ['Starter', 'Pro', 'Team'],
      description: 'Example content card.',
      price: (amount: number) => `€${amount}`,
      perMonth: '/month',
      choose: 'Choose',
    },
  },
  notFound: {
    title: 'This page hasn’t been built yet.',
    text: 'The address may be misspelled, or the page has moved.',
    back: 'Back to home',
  },
}
