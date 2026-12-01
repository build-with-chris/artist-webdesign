import { NodeHtmlMarkdown } from 'node-html-markdown'
import { HTMLElement, parse } from 'node-html-parser'
import { site } from './site'

/**
 * Macht aus dem fertigen HTML einer Seite eine Markdown-Fassung fuer
 * KI-Agenten. Ausgangspunkt ist dieselbe Seite, die Besucher sehen, deshalb
 * kann der Inhalt nicht auseinanderlaufen.
 *
 * Genommen wird nur <main>. Navigation und Footer wiederholen sich auf
 * jeder Seite, die Kontaktdaten kommen stattdessen als kurzer Block ans Ende.
 */

const nhm = new NodeHtmlMarkdown({ bulletMarker: '-', maxConsecutiveNewlines: 2 })

/** Relative Pfade auf die Produktivdomain umschreiben, damit Links ausserhalb der Seite funktionieren. */
function absolute(url: string | undefined): string | undefined {
  if (!url || /^(https?:|mailto:|tel:|data:|#)/.test(url)) return url
  try {
    return new URL(url, site.url).toString()
  } catch {
    return url
  }
}

const BLOCK_TAGS = 'div, p, h1, h2, h3, h4, h5, h6, ul, ol, li, figure, section, article'

// Tailwind-Klassen, mit denen ein Element als Block oder Flex/Grid-Container
// dargestellt wird. Responsive Varianten (sm:flex) zaehlen nicht, das
// Markdown entspricht der schmalen Ansicht.
const DISPLAY_FLEX_GRID = ['flex', 'inline-flex', 'grid', 'inline-grid']
const DISPLAY_BLOCK = ['block', 'inline-block', 'flex', 'inline-flex', 'grid', 'inline-grid']

function hasClass(el: HTMLElement, names: string[]) {
  return names.some((name) => el.classList.contains(name))
}

/** Einzeilige Werte im YAML-Kopf. JSON-Strings sind gueltiges YAML. */
const yaml = (value: string) => JSON.stringify(value)

export function pageMarkdown(html: string, path: string): string {
  const root = parse(html)
  const url = `${site.url}${path === '/' ? '' : path}`
  const title = root.querySelector('title')?.text.trim() || site.name
  const description = root.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''

  const main = root.querySelector('main')
  if (!main) throw new Error(`Kein <main> in ${path}`)

  // Was kein Inhalt ist: Skripte, Icons, Elemente fuer Screenreader
  // versteckt (darunter der Honigtopf im Kontaktformular).
  main
    .querySelectorAll('script, style, noscript, template, svg, [aria-hidden="true"]')
    .forEach((node) => node.remove())

  // Bilder ohne Alt-Text sind Schmuck und tragen nichts bei.
  main.querySelectorAll('img').forEach((img) => {
    if (!img.getAttribute('alt')?.trim()) img.remove()
    else img.setAttribute('src', absolute(img.getAttribute('src')) ?? '')
  })

  // Ein Formular als Markdown ergibt nur lose Feldnamen. Stattdessen ein
  // Link auf die Seite, auf der es ausgefuellt wird.
  main.querySelectorAll('form').forEach((form) => {
    form.replaceWith(`<p><a href="${url}">Formular auf der Website ausfüllen</a></p>`)
  })

  main.querySelectorAll('a[href]').forEach((a) => {
    a.setAttribute('href', absolute(a.getAttribute('href')) ?? '')
  })

  // Eine ganze Karte als Link (Projektkarten) wird in Markdown ein
  // einziger unlesbarer Link. Also: Inhalt normal, Link als eigene Zeile.
  main.querySelectorAll('a').forEach((a) => {
    if (!a.querySelector(BLOCK_TAGS)) return
    const href = a.getAttribute('href') ?? ''
    const label = href.replace(/^https?:\/\//, '').replace(/\/$/, '')
    a.replaceWith(`<div>${a.innerHTML}<p><a href="${href}">${label}</a></p></div>`)
  })

  // Aufklappbare FAQ: Die Frage ist eine Ueberschrift.
  main.querySelectorAll('summary').forEach((summary) => {
    summary.replaceWith(`<h3>${summary.innerHTML}</h3>`)
  })

  // Listen, deren Punkte Ueberschriften enthalten (Ablauf), sind eher
  // Abschnitte. Als Markdown-Liste werden sie unleserlich.
  main.querySelectorAll('ol, ul').forEach((list) => {
    if (!list.querySelector('h1, h2, h3, h4, h5, h6')) return
    list.querySelectorAll('li').forEach((li) => li.replaceWith(`<div>${li.innerHTML}</div>`))
    list.replaceWith(`<div>${list.innerHTML}</div>`)
  })

  // Ueberschriften: Ein vorangestellter Hinweis (als Block gesetzt) wird
  // ein eigener Absatz, Zeilenumbrueche werden Leerzeichen. Markdown-
  // Ueberschriften sind immer einzeilig.
  main.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading) => {
    ;[...heading.childNodes].forEach((child) => {
      if (child instanceof HTMLElement && hasClass(child, DISPLAY_BLOCK)) {
        child.remove()
        heading.insertAdjacentHTML('beforebegin', `<p>${child.innerHTML}</p>`)
      }
    })
    heading.querySelectorAll('br').forEach((br) => br.replaceWith(' '))
  })

  // Was der Browser durch Flexbox, Grid oder Blocksatz trennt, steht im
  // Quelltext oft ohne Leerzeichen nebeneinander ("900 €statt 1400 €").
  main.querySelectorAll('*').forEach((el) => {
    if (hasClass(el, DISPLAY_FLEX_GRID)) {
      const kids = [...el.childNodes]
      kids.forEach((child, i) => {
        if (child instanceof HTMLElement && i < kids.length - 1) {
          child.insertAdjacentHTML('afterend', ' ')
        }
      })
    }
    if (hasClass(el, DISPLAY_BLOCK)) el.insertAdjacentHTML('afterend', ' ')
  })

  // Text mit festen Zeilenumbruechen (Anschrift im Impressum).
  main.querySelectorAll('[class*="whitespace-pre"]').forEach((el) => {
    el.set_content(el.innerHTML.trim().replace(/\n/g, '<br>'))
  })

  const body = nhm.translate(main.innerHTML).trim()

  return [
    '---',
    `title: ${yaml(title)}`,
    ...(description ? [`description: ${yaml(description)}`] : []),
    `url: ${url}`,
    'language: de',
    '---',
    '',
    body,
    '',
    '---',
    '',
    `${site.name}, ${site.owner}, ${site.street}, ${site.postalCode} ${site.city}`,
    `E-Mail: ${site.email} · Telefon und WhatsApp: ${site.phoneDisplay}`,
    `Mehr für Agenten: ${site.url}/llms.txt`,
    '',
  ].join('\n')
}
