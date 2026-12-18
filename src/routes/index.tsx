import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '@/i18n/context'

export const Route = createFileRoute('/')({
  component: StartPage,
})

/**
 * Page de départ du projet. Elle est faite pour être remplacée :
 * c'est ici que commence le premier écran.
 */
function StartPage() {
  const { t } = useI18n()

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-24 sm:px-6">
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
        {t.start.title}
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        {t.start.text}
      </p>
      <p className="mt-10 max-w-xl border-l-2 border-brand pl-4 text-sm text-muted-foreground">
        <span className="block font-medium text-foreground">
          {t.start.exampleLabel}
        </span>
        {t.start.example}
      </p>
    </section>
  )
}
