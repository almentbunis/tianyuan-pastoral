/**
 * A deliberately small, safe Markdown renderer.
 *
 * Plugin READMEs are untrusted text. Atlas never uses
 * `dangerouslySetInnerHTML`: raw HTML stays text, links are limited to
 * http(s)/mailto, and images are limited to absolute http(s) URLs or a
 * same-origin resolver supplied by the caller. The subset covers headings,
 * paragraphs, lists, quotes, fenced code, tables, and inline emphasis — enough
 * to read a plugin description without shipping a second Markdown engine.
 */

import React, { useMemo } from 'react'

const h = React.createElement

const MAX_MARKDOWN = 80_000
const MAX_DEPTH = 4

function safeHref(raw) {
  const value = String(raw ?? '').trim()
  return /^(?:https?:|mailto:)/iu.test(value) ? value : undefined
}

function safeImage(raw, resolveImage) {
  const value = String(raw ?? '').trim()
  if (/^(?:https?:)/iu.test(value)) return value
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/iu.test(value)) return undefined
  try {
    return resolveImage?.(value)
  } catch {
    return undefined
  }
}

function imageNode(src, alt, key) {
  return h('img', {
    key,
    className: 'atlas-md-image',
    src,
    alt,
    loading: 'lazy',
    decoding: 'async',
    referrerPolicy: 'no-referrer',
  })
}

const INLINE = /(!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\))|(\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\))|(`([^`]+)`)|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(~~([^~]+)~~)|(\*([^*]+)\*)|(_([^_]+)_)/gu

function parseInline(text, options = {}, depth = 0) {
  // READMEs are untrusted Markdown. Normalize before any recursion so a
  // malformed capture or a caller's missing value can never reach `.length`.
  if (typeof text !== 'string') text = String(text ?? '')
  if (depth > MAX_DEPTH) return [text]
  const safeOptions = options ?? {}
  const nodes = []
  let last = 0
  let index = 0
  const pattern = new RegExp(INLINE.source, 'gu')
  for (;;) {
    const match = pattern.exec(text)
    if (match === null) break
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const key = `i${depth}-${index++}`
    if (match[1] !== undefined) {
      const src = safeImage(match[3], safeOptions.resolveImage)
      const alt = match[2] ?? ''
      nodes.push(src === undefined
        ? h('span', { key, className: 'atlas-md-muted' }, alt)
        : imageNode(src, alt, key))
    } else if (match[4] !== undefined) {
      const href = safeHref(match[7])
      const label = match[6] ?? ''
      if (href === undefined) nodes.push(h('span', { key, className: 'atlas-md-link-plain' }, label))
      else {
        nodes.push(h('a', {
          key,
          className: 'atlas-md-link',
          href,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, ...parseInline(label, options, depth + 1)))
      }
    } else if (match[8] !== undefined) {
      nodes.push(h('code', { key, className: 'atlas-md-code' }, match[9]))
    } else if (match[10] !== undefined) {
      nodes.push(h('strong', { key }, ...parseInline(match[11] ?? '', options, depth + 1)))
    } else if (match[12] !== undefined) {
      nodes.push(h('strong', { key }, ...parseInline(match[13] ?? '', options, depth + 1)))
    } else if (match[14] !== undefined) {
      nodes.push(h('del', { key }, ...parseInline(match[15] ?? '', options, depth + 1)))
    } else if (match[16] !== undefined) {
      nodes.push(h('em', { key }, ...parseInline(match[17] ?? '', options, depth + 1)))
    } else if (match[18] !== undefined) {
      nodes.push(h('em', { key }, ...parseInline(match[19] ?? '', options, depth + 1)))
    }
    last = match.index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

function isBlockStart(line) {
  const trimmed = line.trimStart()
  return trimmed === ''
    || /^#{1,6}\s+/u.test(trimmed)
    || /^(?:```|~~~)/u.test(trimmed)
    || /^>/u.test(trimmed)
    || /^(?:[-*+]|\d+[.)])\s+/u.test(trimmed)
    || /^(?:---+|\*\*\*+|___+)\s*$/u.test(trimmed)
    || /^\|.*\|\s*$/u.test(trimmed)
}

function splitRow(line) {
  let text = line.trim()
  if (text.startsWith('|')) text = text.slice(1)
  if (text.endsWith('|')) text = text.slice(0, -1)
  return text.split('|').map(cell => cell.trim())
}

function isSeparatorRow(line) {
  const cells = splitRow(line)
  return cells.length > 0 && cells.every(cell => /^:?-{3,}:?$/u.test(cell))
}

function alignments(line) {
  return splitRow(line).map((cell) => {
    const left = cell.startsWith(':')
    const right = cell.endsWith(':')
    if (left && right) return 'center'
    if (right) return 'right'
    return left ? 'left' : undefined
  })
}

function renderTable(lines, start, options, keyBase) {
  const header = splitRow(lines[start])
  const aligns = alignments(lines[start + 1])
  let end = start + 2
  const rows = []
  while (end < lines.length && lines[end].includes('|') && lines[end].trim() !== '') {
    rows.push(splitRow(lines[end]))
    end += 1
  }
  const children = [
    h('thead', { key: 'head' }, h('tr', null, ...header.map((cell, index) => h('th', {
      key: `th-${index}`,
      style: aligns[index] === undefined ? undefined : { textAlign: aligns[index] },
    }, ...parseInline(cell, options))))),
  ]
  if (rows.length > 0) {
    children.push(h('tbody', { key: 'body' }, ...rows.map((row, rowIndex) => h('tr', { key: `tr-${rowIndex}` }, ...row.map((cell, cellIndex) => h('td', {
      key: `td-${cellIndex}`,
      style: aligns[cellIndex] === undefined ? undefined : { textAlign: aligns[cellIndex] },
    }, ...parseInline(cell, options)))))))
  }
  return { node: h('div', { key: keyBase, className: 'atlas-md-table-wrap' }, h('table', { className: 'atlas-md-table' }, ...children)), next: end }
}

function renderList(lines, start, options, keyBase) {
  const ordered = /^\s*\d+[.)]\s+/u.test(lines[start])
  const items = []
  let end = start
  let item = null
  while (end < lines.length) {
    const line = lines[end]
    if (line.trim() === '') break
    const match = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/u.exec(line)
    if (match !== null) {
      if (item !== null) items.push(item)
      item = match[1]
      end += 1
      continue
    }
    if (/^\s{2,}\S/u.test(line) && item !== null) {
      item = `${item} ${line.trim()}`
      end += 1
      continue
    }
    break
  }
  if (item !== null) items.push(item)
  const list = h(ordered ? 'ol' : 'ul', { key: keyBase, className: 'atlas-md-list' }, ...items.map((value, index) => {
    const task = /^\[( |x|X)\]\s+(.*)$/u.exec(value)
    if (task !== null) {
      return h('li', { key: `li-${index}`, className: 'atlas-md-task' }, h('span', {
        className: task[1].trim() === '' ? 'atlas-md-checkbox' : 'atlas-md-checkbox atlas-md-checkbox-on',
        'aria-hidden': 'true',
      }, task[1].trim() === '' ? '' : '✓'), h('span', null, ...parseInline(task[2] ?? '', options)))
    }
    return h('li', { key: `li-${index}` }, ...parseInline(value ?? '', options))
  }))
  return { node: list, next: end }
}

function renderBlocks(markdown, options, depth = 0, keyBase = 'b') {
  const lines = String(markdown ?? '').replace(/\r\n?/gu, '\n').split('\n')
  if (depth > MAX_DEPTH) return [h('p', { key: keyBase, className: 'atlas-md-p' }, ...parseInline(lines.join(' '), options))]
  const nodes = []
  let index = 0
  let seq = 0
  const key = () => `${keyBase}-${seq++}`
  while (index < lines.length) {
    const line = lines[index]
    if (line.trim() === '') {
      index += 1
      continue
    }
    if (/^\s*<!--/u.test(line)) {
      let end = index
      while (end < lines.length && !lines[end].includes('-->')) end += 1
      index = Math.min(lines.length, end + 1)
      continue
    }
    const fence = /^\s*(```|~~~)\s*(.*)$/u.exec(line)
    if (fence !== null) {
      const marker = fence[1]
      const language = fence[2].trim()
      const body = []
      index += 1
      while (index < lines.length && !new RegExp(`^\\s*${marker}\\s*$`, 'u').test(lines[index])) {
        body.push(lines[index])
        index += 1
      }
      if (index < lines.length) index += 1
      nodes.push(h('pre', {
        key: key(),
        className: 'atlas-md-pre',
        'data-language': language === '' ? undefined : language,
      }, h('code', null, body.join('\n'))))
      continue
    }
    const heading = /^(#{1,6})\s+(.*)$/u.exec(line.trimStart())
    if (heading !== null) {
      const level = Math.min(6, heading[1].length)
      nodes.push(h(`h${level}`, { key: key(), className: `atlas-md-h atlas-md-h${level}` }, ...parseInline(heading[2], options)))
      index += 1
      continue
    }
    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/u.test(line)) {
      nodes.push(h('hr', { key: key(), className: 'atlas-md-hr' }))
      index += 1
      continue
    }
    if (/^\s*>/u.test(line)) {
      const quote = []
      while (index < lines.length && /^\s*>/u.test(lines[index])) {
        quote.push(lines[index].replace(/^\s*>\s?/u, ''))
        index += 1
      }
      nodes.push(h('blockquote', { key: key(), className: 'atlas-md-quote' },
        ...renderBlocks(quote.join('\n'), options, depth + 1, key())))
      continue
    }
    if (line.includes('|') && index + 1 < lines.length && isSeparatorRow(lines[index + 1])) {
      const table = renderTable(lines, index, options, key())
      nodes.push(table.node)
      index = table.next
      continue
    }
    if (/^\s*(?:[-*+]|\d+[.)])\s+/u.test(line)) {
      const list = renderList(lines, index, options, key())
      nodes.push(list.node)
      index = list.next
      continue
    }
    const paragraph = [line.trim()]
    index += 1
    while (index < lines.length && lines[index].trim() !== '' && !isBlockStart(lines[index])) {
      paragraph.push(lines[index].trim())
      index += 1
    }
    nodes.push(h('p', { key: key(), className: 'atlas-md-p' }, ...parseInline(paragraph.join(' '), options)))
  }
  return nodes
}

/**
 * Render one Markdown document.
 * @param props.markdown - untrusted markdown text.
 * @param props.resolveImage - maps a relative image path to an authorized URL.
 * @param props.truncatedLabel - shown when the document exceeds the display cap.
 */
export function AtlasMarkdown({ markdown, resolveImage, truncatedLabel }) {
  const nodes = useMemo(() => {
    const text = String(markdown ?? '')
    const truncated = text.length > MAX_MARKDOWN
    const body = renderBlocks(truncated ? text.slice(0, MAX_MARKDOWN) : text, { resolveImage })
    if (truncated) body.push(h('p', { key: 'truncated', className: 'atlas-md-muted' }, truncatedLabel))
    return body
  }, [markdown, resolveImage, truncatedLabel])
  return h('div', { className: 'atlas-md' }, ...nodes)
}
