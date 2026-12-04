/** A keyboard-first command palette over the loaded catalog, profile, and commands. */

import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { PluginIcon } from './common.jsx'
import { IconClose, IconCommand, IconDownload, IconGrid, IconPackage, IconPlus, IconRefresh, IconSearch, IconSliders, IconStar } from './icons.jsx'
import { bundleHaystack, bundleStatus, bundleTitle, entryDescription, entryHaystack, entryTitle, fuzzyScore, isListableBundle, statusLabelKey } from './helpers.js'

const GROUPS = ['plugins', 'installed', 'commands']

function ResultRow({ id, item, active, onHover, onSelect }) {
  return (
    <li
      id={id}
      role="option"
      aria-selected={active}
      className="atlas-palette-row"
      data-active={active ? 'true' : undefined}
      onMouseMove={onHover}
      onMouseDown={(event) => { event.preventDefault(); onSelect(item) }}
    >
      <span className="atlas-palette-icon">{item.icon}</span>
      <span className="atlas-palette-text">
        <span className="atlas-palette-title">{item.title}</span>
        {item.subtitle === undefined || item.subtitle === '' ? null : <span className="atlas-palette-subtitle">{item.subtitle}</span>}
      </span>
      {item.badge === undefined ? null : <span className="atlas-palette-badge">{item.badge}</span>}
    </li>
  )
}

export function AtlasPalette({ t, controller, listing, profile, preferences, resolveText, language }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const deferredQuery = useDeferredValue(query)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const dialogRef = useRef(null)
  const restoreRef = useRef(null)

  useEffect(() => {
    restoreRef.current = document.activeElement
    const frame = requestAnimationFrame(() => { inputRef.current?.focus() })
    return () => {
      cancelAnimationFrame(frame)
      const previous = restoreRef.current
      if (previous !== null && typeof previous.focus === 'function') previous.focus()
    }
  }, [])

  const commandItems = useMemo(() => [
    { id: 'command:refresh', title: t('commandRefresh'), icon: <IconRefresh size={14} />, run: () => { controller.setLens('discover'); controller.refreshMarket() } },
    { id: 'command:sources', title: t('commandSources'), icon: <IconSliders size={14} />, run: () => { controller.openSources() } },
    { id: 'command:install', title: t('commandInstall'), icon: <IconPlus size={14} />, run: () => { controller.beginManualInstall() } },
    { id: 'command:installed', title: t('commandInstalled'), icon: <IconPackage size={14} />, run: () => { controller.setLens('installed') } },
    { id: 'command:updates', title: t('commandUpdates'), icon: <IconDownload size={14} />, run: () => { controller.setLens('updates') } },
    { id: 'command:discover', title: t('commandDiscover'), icon: <IconGrid size={14} />, run: () => { controller.setLens('discover') } },
  ], [t, controller])

  const results = useMemo(() => {
    const needle = deferredQuery.trim()
    const groups = { plugins: [], installed: [], commands: [] }
    if (needle === '') {
      for (const name of preferences.favorites.slice(0, 4)) {
        const entry = controller.entry(name)
        const bundle = controller.bundle(name)
        if (entry !== undefined) {
          groups.plugins.push({ id: `favorite:${name}`, title: entryTitle(entry, resolveText), subtitle: t('favorites'), badge: t('favoriteShort'), icon: <PluginIcon src={entry.icon} title={entryTitle(entry, resolveText)} size={24} />, run: () => { controller.openFavorite(name) } })
        } else if (bundle !== undefined) {
          groups.installed.push({ id: `favorite:${name}`, title: bundleTitle(bundle, resolveText), subtitle: t('favorites'), badge: t('favoriteShort'), icon: <PluginIcon src={bundle.meta?.icon} title={bundleTitle(bundle, resolveText)} size={24} />, run: () => { controller.openFavorite(name) } })
        }
      }
      for (const name of preferences.recent.slice(0, 3)) {
        const entry = controller.entry(name)
        const bundle = controller.bundle(name)
        if (entry !== undefined && !groups.plugins.some(item => item.id === `favorite:${name}`)) {
          groups.plugins.push({ id: `recent:${name}`, title: entryTitle(entry, resolveText), subtitle: t('recent'), icon: <PluginIcon src={entry.icon} title={entryTitle(entry, resolveText)} size={24} />, run: () => { controller.openFavorite(name) } })
        } else if (bundle !== undefined && !groups.installed.some(item => item.id === `favorite:${name}`)) {
          groups.installed.push({ id: `recent:${name}`, title: bundleTitle(bundle, resolveText), subtitle: t('recent'), icon: <PluginIcon src={bundle.meta?.icon} title={bundleTitle(bundle, resolveText)} size={24} />, run: () => { controller.openFavorite(name) } })
        }
      }
      groups.commands.push(...commandItems.map(item => ({ ...item, subtitle: undefined, badge: undefined })))
      return groups
    }
    const catalog = listing?.entries ?? []
    const scored = []
    for (const entry of catalog) {
      const score = fuzzyScore(needle, entryHaystack(entry, resolveText))
      if (score > 0) scored.push({ entry, score })
    }
    scored.sort((left, right) => right.score - left.score)
    groups.plugins.push(...scored.slice(0, 8).map(({ entry }) => ({
      id: `market:${entry.name}`,
      title: entryTitle(entry, resolveText),
      subtitle: entryDescription(entry, resolveText) || entry.name,
      badge: entry.installation.status === 'not-installed' ? undefined : t('installed'),
      icon: <PluginIcon src={entry.icon} title={entryTitle(entry, resolveText)} size={24} />,
      run: () => { controller.select('market', entry.name) },
    })))
    const bundles = profile.bundles
      .filter(isListableBundle)
      .map(bundle => ({ bundle, score: fuzzyScore(needle, bundleHaystack(bundle, resolveText)) }))
      .filter(item => item.score > 0)
      .sort((left, right) => right.score - left.score)
    groups.installed.push(...bundles.slice(0, 6).map(({ bundle }) => ({
      id: `installed:${bundle.name}`,
      title: bundleTitle(bundle, resolveText),
      subtitle: bundle.name,
      badge: t(statusLabelKey(bundleStatus(bundle))),
      icon: <PluginIcon src={bundle.meta?.icon} title={bundleTitle(bundle, resolveText)} size={24} />,
      run: () => { controller.select('installed', bundle.name) },
    })))
    groups.commands.push(...commandItems
      .map(item => ({ ...item, score: fuzzyScore(needle, item.title) }))
      .filter(item => item.score > 0)
      .sort((left, right) => right.score - left.score)
      .slice(0, 4)
      .map(({ score, ...item }) => ({ ...item, subtitle: undefined, badge: undefined })))
    return groups
  }, [deferredQuery, listing, profile.bundles, preferences, commandItems, controller, resolveText, t])

  const flat = useMemo(() => GROUPS.flatMap(group => results[group]), [results])

  useEffect(() => {
    if (active >= flat.length) setActive(flat.length === 0 ? 0 : flat.length - 1)
  }, [active, flat.length])

  useEffect(() => {
    const id = `atlas-palette-${active}`
    const element = document.getElementById(id)
    if (element !== null) element.scrollIntoView({ block: 'nearest' })
  }, [active])

  const run = (item) => {
    controller.closePalette()
    item.run()
  }

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      controller.closePalette()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive(index => (flat.length === 0 ? 0 : (index + 1) % flat.length))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive(index => (flat.length === 0 ? 0 : (index - 1 + flat.length) % flat.length))
      return
    }
    if (event.key === 'Enter') {
      // The input owns the combobox; a focused button keeps its own Enter.
      if (document.activeElement !== inputRef.current) return
      event.preventDefault()
      const item = flat[active]
      if (item !== undefined) run(item)
      return
    }
    if (event.key === 'Tab') {
      const focusables = dialogRef.current?.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])') ?? []
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  let index = 0
  const groups = GROUPS.map((group) => {
    const items = results[group]
    if (items.length === 0) return null
    const title = group === 'plugins' ? t('palettePlugins') : group === 'installed' ? t('paletteInstalled') : t('paletteCommands')
    const rows = items.map((item) => {
      const current = index
      index += 1
      return <ResultRow key={item.id} id={`atlas-palette-${current}`} item={item} active={current === active} onHover={() => { setActive(current) }} onSelect={run} />
    })
    return (
      <div key={group} className="atlas-palette-group" role="group" aria-label={title}>
        <h3 className="atlas-palette-group-title">{title}</h3>
        <ul role="presentation">{rows}</ul>
      </div>
    )
  }).filter(Boolean)

  return (
    <div className="atlas-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) controller.closePalette() }}>
      <div
        ref={dialogRef}
        className="atlas-palette"
        role="dialog"
        aria-modal="true"
        aria-label={t('quickFind')}
        onKeyDown={onKeyDown}
      >
        <div className="atlas-palette-head">
          <IconSearch size={16} className="atlas-palette-search-icon" />
          <input
            ref={inputRef}
            className="atlas-palette-input"
            type="text"
            value={query}
            placeholder={t('palettePlaceholder')}
            aria-label={t('palettePlaceholder')}
            aria-autocomplete="list"
            aria-controls="atlas-palette-results"
            aria-activedescendant={flat.length === 0 ? undefined : `atlas-palette-${active}`}
            role="combobox"
            aria-expanded="true"
            spellCheck={false}
            autoComplete="off"
            onChange={(event) => { setQuery(event.target.value); setActive(0) }}
          />
          <button type="button" className="atlas-icon-btn" aria-label={t('close')} onClick={() => { controller.closePalette() }}><IconClose size={13} /></button>
        </div>
        <div ref={listRef} id="atlas-palette-results" className="atlas-palette-results" role="listbox" aria-label={t('quickFind')}>
          {flat.length === 0 ? (
            <p className="atlas-palette-empty">{deferredQuery.trim() === '' ? t('paletteEmpty') : t('paletteNoResults')}</p>
          ) : groups}
        </div>
        <div className="atlas-palette-foot">
          <span>{t('paletteHint')}</span>
          <span className="atlas-palette-brand"><IconCommand size={11} />{t('panel')}</span>
        </div>
      </div>
    </div>
  )
}
