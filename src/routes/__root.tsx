import { createRootRoute, Outlet } from '@tanstack/react-router'
import { LanguageSwitch } from '@/components/language-switch'
import { NotFound } from '@/components/not-found'
import { ThemeToggle } from '@/components/theme-toggle'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

/**
 * Cadre commun à toutes les pages. Volontairement vide : pas d'en-tête,
 * pas de menu, pas de pied de page. Ajoute-les ici quand le projet en a besoin.
 */
function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      {/* Thème et langue. À déplacer dans l'en-tête quand tu en crées un. */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-1">
        <ThemeToggle />
        <LanguageSwitch />
      </div>

      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}
