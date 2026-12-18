import type { Lang } from '@/i18n/context'

/**
 * Affiche une date « AAAA-MM-JJ » dans la langue du site :
 * « 18 décembre 2026 » ou « December 18, 2026 ».
 * Lue en UTC pour ne jamais décaler d'un jour selon le fuseau du visiteur.
 */
export function formatDate(
  isoDate: string,
  lang: Lang,
  month: 'long' | 'short' = 'long',
) {
  return new Intl.DateTimeFormat(lang, {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(isoDate))
}
