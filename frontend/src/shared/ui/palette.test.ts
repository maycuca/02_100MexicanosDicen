/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { DEFAULT_THEME, THEMES } from './themes'

// Spec 012 (T1720, T1722): temas sin morados (AC-139, AC-149) y con contraste AA (AC-140, AC-149).
// Se lee con fs (no con ?raw): Vitest no procesa el contenido de los .css. Vitest corre en frontend/.
const read = (p: string) => readFileSync(resolve(process.cwd(), p), 'utf8')
const css = read('src/shared/ui/theme.css')

/** Bloque de tokens del tema (`:root[data-theme='x'] { … }`); el de por defecto también aplica a `:root`. */
function block(theme: string): string {
  const m = css.match(new RegExp(`:root(?:, :root)?\\[data-theme='${theme}'\\] \\{([^}]*)\\}`))
  if (!m) throw new Error(`tema ${theme} no encontrado`)
  return m[1]
}

/** Valor de un token en el tema; si el tema no lo redefine, el del tema por defecto. */
function token(theme: string, name: string): string {
  const re = new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`)
  const own = block(theme).match(re) ?? block('cempasuchil').match(re)
  if (!own) throw new Error(`token ${name} no encontrado en ${theme}`)
  return own[1].toLowerCase()
}

/** Luminancia relativa WCAG 2.x. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Morado: el azul domina claramente sobre el verde y el rojo supera al verde (tono ~250°–300°). */
function isPurple(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return b > g + 40 && b >= r - 10 && r > g
}

const IDS = THEMES.map((t) => t.id.toLowerCase())

describe('spec 012 · temas', () => {
  it('AC-139 · AC-146 el tema por defecto es Noche de cempasúchil y theme-color es su fondo', () => {
    expect(DEFAULT_THEME).toBe('CEMPASUCHIL')
    expect(css).toContain(":root, :root[data-theme='cempasuchil'] {")
    expect(token('cempasuchil', '--cm-bg')).toBe('#2d0b1e')
    expect(token('cempasuchil', '--cm-accent')).toBe('#ff9f1c')
    expect(read('index.html')).toContain('<meta name="theme-color" content="#2d0b1e" />')
  })

  it('AC-146 hay cinco temas, cada uno con sus tokens, y la barra del navegador usa el fondo de cada tema', () => {
    expect(IDS).toEqual(['cempasuchil', 'feria', 'talavera', 'mercado', 'oscuro'])
    for (const t of THEMES) expect(token(t.id.toLowerCase(), '--cm-bg'), t.id).toBe(t.themeColor)
    expect(block('mercado')).toContain('color-scheme: light')
    expect(token('oscuro', '--cm-bg')).toBe('#000000')
  })

  it.each([
    'src/shared/ui/theme.css',
    'index.html',
    'public/favicon.svg',
    'src/features/title/TitleBackdrop.tsx',
    'src/shared/ui/Confetti.tsx',
    'src/features/screen/Board.tsx',
    'src/shared/ui/themes.ts',
  ])('AC-139 · AC-149 no queda ningún morado en %s', (file) => {
    const text = read(file)
    const hexes = [...text.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
    const rgbs = [...text.matchAll(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g)].map(
      (m) => '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join(''),
    )
    expect([...hexes, ...rgbs].filter(isPurple)).toEqual([])
  })

  it.each(IDS)('AC-140 · AC-149 «%s»: texto, apagado y oro sobre fondo y superficies con contraste ≥ 4.5:1', (theme) => {
    for (const fg of ['--cm-text', '--cm-muted', '--cm-gold']) {
      for (const bg of ['--cm-bg', '--cm-surface', '--cm-surface-2']) {
        expect(contrast(token(theme, fg), token(theme, bg)), `${fg} sobre ${bg}`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  it.each(IDS)('AC-140 · AC-149 «%s»: texto oscuro sobre el botón de acento y el dorado de relleno ≥ 4.5:1', (theme) => {
    for (const bg of ['--cm-accent', '--cm-gold-fill']) {
      expect(contrast(token(theme, '--cm-ink'), token(theme, bg)), `--cm-ink sobre ${bg}`).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('AC-149 «talavera»: texto claro sobre los botones azul talavera ≥ 4.5:1', () => {
    expect(contrast(token('talavera', '--cm-text'), token('talavera', '--cm-talavera'))).toBeGreaterThanOrEqual(4.5)
  })

  it('AC-142 la fuente redonda está incluida en la app (sin CDN)', () => {
    expect(read('src/main.tsx')).toContain("import '@fontsource-variable/baloo-2'")
    expect(css).toMatch(/--cm-font-display:\s*'Baloo 2 Variable'/)
    expect(read('index.html')).not.toMatch(/fonts\.googleapis|fonts\.gstatic/)
  })
})
