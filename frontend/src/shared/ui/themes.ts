import type { components } from '../api/schema'

/** Spec 012 (AC-146): tema visual de la sala; el valor viaja en el contrato (`Theme`, AC-147). */
export type Theme = components['schemas']['Theme']

export const DEFAULT_THEME: Theme = 'CEMPASUCHIL'

/** Orden del selector «Tema» en AJUSTES; `themeColor` es el `--cm-bg` de cada tema (barra del navegador). */
export const THEMES: readonly { id: Theme; label: string; themeColor: string }[] = [
  { id: 'CEMPASUCHIL', label: 'Noche de cempasúchil', themeColor: '#2d0b1e' },
  { id: 'FERIA', label: 'Atardecer de feria', themeColor: '#2b1410' },
  { id: 'TALAVERA', label: 'Terracota y talavera', themeColor: '#2e140c' },
  { id: 'MERCADO', label: 'Mercado de día', themeColor: '#fff4e0' },
  { id: 'OSCURO', label: 'Modo oscuro', themeColor: '#000000' },
]

export const THEME_IDS: readonly Theme[] = THEMES.map((t) => t.id)

export const themeLabel = (id: Theme) => THEMES.find((t) => t.id === id)?.label ?? id

/** AC-148: aplica el tema a toda la página (`data-theme` en `<html>`) y a la barra del navegador. */
export function applyTheme(theme: Theme | null | undefined): void {
  const t = THEMES.find((x) => x.id === theme) ?? THEMES[0]
  const root = document.documentElement
  if (root.dataset.theme !== t.id.toLowerCase()) root.dataset.theme = t.id.toLowerCase()
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.themeColor)
}
