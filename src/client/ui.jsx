/** The Atlas workspace shell: header, rail, list, status bar. */

import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { AtlasGlyph, AtlasMark, IconAlert, IconChevronDown, IconClose, IconDownload, IconGrid, IconPlus, IconRefresh, IconSearch, IconSliders, IconStar } from './icons.jsx'
import { AtlasInspector } from './inspector.jsx'
import { AtlasPalette } from './palette.jsx'
import { SourcesDialog } from './sources.jsx'
import { DiagnosticsDialog } from './diagnostics.jsx'
import { BulkUpdateConfirm, BulkUpdateOverlay } from './bulk.jsx'
import { copyText } from './clipboard.js'
import { PluginIcon, Switch, Tag } from './common.jsx'
import {
  bundleDescription, bundleHaystack, bundleStatus, bundleTitle, entryDescription, entryHaystack, entryTitle, isListableBundle,
  formatDate, formatIsoDate, formatRelative, healthCounts, healthEntries, indexLabel, modifierKey, presentedVersion, statusLabelKey, truncate, updateCandidate,
  versionCompatible, isPrerelease,
} from './helpers.js'

function Section({ title, children, muted = false }) {
  return (
    <section className="atlas-section" data-muted={muted ? 'true' : undefined}>
      <h2 className="atlas-section-title">{title}</h2>
      {children}
    </section>
  )
}

function SkeletonRows({ count = 5 }) {
  return (
    <ul className="atlas-rows atlas-skeleton" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="atlas-row atlas-row-skeleton">
          <span className="atlas-skeleton-block atlas-skeleton-icon" />
          <span className="atlas-skeleton-main">
            <span className="atlas-skeleton-block atlas-skeleton-title" />
            <span className="atlas-skeleton-block atlas-skeleton-line" />
            <span className="atlas-skeleton-block atlas-skeleton-short" />
          </span>
        </li>
      ))}
    </ul>
  )
}

function EmptyState({ icon, title, body, action }) {
  return (
    <div className="atlas-empty">
      {icon === undefined ? null : <span className="atlas-empty-icon">{icon}</span>}
      <h3 className="atlas-empty-title">{title}</h3>
      {body === undefined ? null : <p className="atlas-empty-body">{body}</p>}
      {action === undefined ? null : <div className="atlas-empty-action">{action}</div>}
    </div>
  )
}

function SearchField({ value, onChange, placeholder, onClear, t }) {
  return (
    <div className="atlas-search">
      <IconSearch size={14} className="atlas-search-icon" />
      <input
        className="atlas-search-input"
        type="search"
        value={value}
        aria-label={placeholder}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        onChange={(event) => { onChange(event.target.value) }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value !== '') {
            event.stopPropagation()
            onClear()
          }
        }}
      />
      {value === '' ? null : (
        <button type="button" className="atlas-search-clear" aria-label={t('clearSearch')} onClick={onClear}>
          <IconClose size={11} />
        </button>
      )}
    </div>
  )
}

function Segmented({ value, onChange, options, label }) {
  return (
    <div className="atlas-segmented" role="group" aria-label={label}>
      {options.map(option => (
        <button
          key={option.id}
          type="button"
          className="atlas-segmented-item"
          data-active={value === option.id ? 'true' : undefined}
          aria-pressed={value === option.id}
          onClick={() => { onChange(option.id) }}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function InstallChip({ t, install, onOpen }) {
  if (install === null) return null
  const active = ['starting', 'running', 'applying', 'cancelling'].includes(install.phase)
  if (!active) return null
  return (
    <button type="button" className="atlas-install-chip" onClick={onOpen} aria-label={t('installing')}>
      <span className="atlas-spinner" aria-hidden="true" />
      <span>{t('installing')}</span>
    </button>
  )
}

function Topbar({ t, controller, lens, listing, profile, updates, updateCount, install, railOpen }) {
  const installedCount = profile.bundles.filter(bundle => bundle.installed && isListableBundle(bundle)).length
  const health = healthCounts(profile, updates)
  const counts = {
    discover: listing?.total,
    installed: installedCount,
    health: health.attention > 0 ? health.attention : undefined,
    updates: updateCount > 0 ? updateCount : undefined,
  }
  const activeLens = lens
  const refresh = () => {
    if (lens === 'discover') controller.refreshMarket()
    else if (lens === 'installed') void controller.loadProfile()
    else if (lens === 'health') {
      void controller.loadProfile()
      void controller.checkUpdates()
    } else void controller.checkUpdates()
  }
  const refreshBusy = lens === 'updates' || lens === 'health' ? updates.status === 'loading' : false
  return (
    <header className="atlas-topbar">
      <div className="atlas-brand">
        <span className="atlas-brand-mark"><AtlasMark size={26} /></span>
        <span className="atlas-brand-text">
          <span className="atlas-brand-title">{t('title')}</span>
          <span className="atlas-brand-subtitle">{t('subtitle')}</span>
        </span>
      </div>
      <nav className="atlas-lenses" aria-label={t('title')}>
        {['discover', 'installed', 'health', 'updates'].map((id) => {
          const label = id === 'discover' ? 'lensDiscover' : id === 'installed' ? 'lensInstalled' : id === 'health' ? 'lensHealth' : 'lensUpdates'
          const count = counts[id]
          return (
            <button
              key={id}
              type="button"
              className="atlas-lens"
              data-active={activeLens === id ? 'true' : undefined}
              aria-pressed={activeLens === id}
              onClick={() => { controller.setLens(id) }}
            >
              <span>{t(label)}</span>
              {count === undefined ? null : <span className="atlas-lens-count">{count > 999 ? '999+' : count}</span>}
            </button>
          )
        })}
      </nav>
      <div className="atlas-top-actions">
        <InstallChip t={t} install={install} onOpen={() => { controller.openInstall() }} />
        <button type="button" className="atlas-btn atlas-btn-quiet atlas-quickfind" onClick={() => { controller.openPalette() }} aria-label={t('quickFind')}>
          <IconSearch size={14} />
          <span className="atlas-quickfind-label">{t('quickFind')}</span>
          <kbd className="atlas-kbd">{modifierKey(t)} K</kbd>
        </button>
        <button type="button" className="atlas-icon-btn" aria-label={t('refresh')} title={t('refresh')} onClick={refresh} disabled={refreshBusy}>
          <IconRefresh size={15} className={refreshBusy ? 'atlas-spin' : undefined} />
        </button>
        <button type="button" className="atlas-btn atlas-btn-primary atlas-add-btn" onClick={() => { controller.beginManualInstall() }}>
          <IconPlus size={14} />
          <span className="atlas-add-label">{t('installFromSpec')}</span>
        </button>
        <button
          type="button"
          className="atlas-icon-btn atlas-filter-btn"
          aria-label={t('filters')}
          title={t('filters')}
          aria-expanded={railOpen}
          onClick={() => { controller.toggleRail() }}
        >
          <IconSliders size={15} />
        </button>
      </div>
    </header>
  )
}

function Rail({ t, controller, lens, sources, listing, profile, updates, updateCount, preferences, resolveText, profileGroup, setProfileGroup }) {
  const selectedIndex = sources.indexes.find(index => index.url === sources.selected)
  const categories = listing?.metadata?.categories ?? {}
  const labels = listing?.metadata?.labels ?? {}
  const groups = [
    ['all', t('showAll'), profile.bundles.filter(isListableBundle).length],
    ['active', t('groupActive'), profile.bundles.filter(bundle => isListableBundle(bundle) && bundleStatus(bundle) === 'active').length],
    ['inactive', t('groupInactive'), profile.bundles.filter(bundle => isListableBundle(bundle) && bundleStatus(bundle) === 'inactive').length],
    ['available', t('groupAvailable'), profile.bundles.filter(bundle => isListableBundle(bundle) && bundleStatus(bundle) === 'available').length],
    ['problems', t('groupProblems'), profile.bundles.filter(bundle => isListableBundle(bundle) && bundleStatus(bundle) === 'error').length],
  ]
  return (
    <aside className="atlas-rail" aria-label={t('filters')}>
      {lens === 'discover' ? (
        <>
          <Section title={t('selectedSource')}>
            <button type="button" className="atlas-source" onClick={() => { controller.openSources() }}>
              <span className="atlas-source-mark"><IconGrid size={14} /></span>
              <span className="atlas-source-text">
                <span className="atlas-source-name">{selectedIndex === undefined ? t('noSources') : indexLabel(selectedIndex, resolveText)}</span>
                <span className="atlas-source-meta">
                  {sources.status === 'loading' ? t('checking') : t('sourceCount', { count: sources.indexes.length })}
                </span>
              </span>
              <IconChevronDown size={13} className="atlas-source-chevron" />
            </button>
            {sources.error === null ? null : (
              <p className="atlas-rail-error" role="alert">
                {sources.error.kind === 'invalid' ? t('sourceInvalid') : sources.error.kind === 'duplicate' ? t('sourceDuplicate') : sources.error.kind === 'unavailable' ? t('sourceUnavailable') : t('sourceFailed')}
              </p>
            )}
            {sources.indexes.length === 0 ? (
              <button type="button" className="atlas-btn atlas-btn-primary atlas-btn-block" onClick={() => { void controller.addCommunitySource() }} disabled={sources.status !== 'ready' || sources.saving}>
                <IconPlus size={13} />{t('addCommunity')}
              </button>
            ) : null}
          </Section>

          {Object.keys(categories).length === 0 ? null : (
            <Section title={t('categories')}>
              <div className="atlas-nav-list">
                <button type="button" className="atlas-nav-item" data-active={listing?.query.category === null ? 'true' : undefined} aria-current={listing?.query.category === null ? 'true' : undefined} onClick={() => { controller.setCategory(null) }}>
                  <span>{t('allCategories')}</span>
                </button>
                {Object.entries(categories).map(([id, declaration]) => (
                  <button key={id} type="button" className="atlas-nav-item" data-active={listing?.query.category === id ? 'true' : undefined} aria-current={listing?.query.category === id ? 'true' : undefined} onClick={() => { controller.setCategory(id) }}>
                    <span>{resolveText(declaration.title)}</span>
                  </button>
                ))}
              </div>
            </Section>
          )}

          {Object.keys(labels).length === 0 ? null : (
            <Section title={t('labels')}>
              <div className="atlas-chips">
                {Object.entries(labels).map(([id, declaration]) => (
                  <button
                    key={id}
                    type="button"
                    className="atlas-chip"
                    data-active={listing?.query.labels.includes(id) ? 'true' : undefined}
                    aria-pressed={listing?.query.labels.includes(id)}
                    onClick={() => { controller.toggleLabel(id) }}
                  >
                    {resolveText(declaration.title)}
                  </button>
                ))}
              </div>
            </Section>
          )}

          <Section title={t('favorites')}>
            {preferences.favorites.length === 0 ? (
              <p className="atlas-rail-muted">{t('favoritesEmpty')}</p>
            ) : (
              <div className="atlas-nav-list">
                {preferences.favorites.map(name => (
                  <button key={name} type="button" className="atlas-nav-item atlas-nav-item-icon" onClick={() => { controller.openFavorite(name) }} title={name}>
                    <IconStar size={12} filled />
                    <span className="atlas-ellipsis">{name}</span>
                  </button>
                ))}
              </div>
            )}
          </Section>

          {preferences.recent.length === 0 ? null : (
            <Section title={t('recent')}>
              <div className="atlas-nav-list">
                {preferences.recent.map(name => (
                  <button key={name} type="button" className="atlas-nav-item atlas-nav-item-compact" onClick={() => { controller.openFavorite(name) }} title={name}>
                    <span className="atlas-ellipsis">{name}</span>
                  </button>
                ))}
              </div>
            </Section>
          )}
        </>
      ) : null}

      {lens === 'installed' ? (
        <>
          <Section title={t('lensInstalled')}>
            <div className="atlas-summary">
              <span className="atlas-summary-number">{profile.bundles.filter(bundle => bundle.installed && isListableBundle(bundle)).length}</span>
              <span className="atlas-summary-label">{t('installed')}</span>
            </div>
            <div className="atlas-nav-list">
              {groups.map(([id, label, count]) => (
                <button key={id} type="button" className="atlas-nav-item" data-active={profileGroup === id ? 'true' : undefined} aria-current={profileGroup === id ? 'true' : undefined} onClick={() => { setProfileGroup(id) }}>
                  <span>{label}</span>
                  <span className="atlas-nav-count">{count}</span>
                </button>
              ))}
            </div>
          </Section>
          <Section title={t('lensUpdates')}>
            <button type="button" className="atlas-btn atlas-btn-block" onClick={() => { controller.setLens('updates') }}>
              <IconDownload size={13} />
              {updateCount > 0 ? t('updateAvailable', { count: updateCount }) : t('checkUpdates')}
            </button>
          </Section>
        </>
      ) : null}

      {lens === 'updates' ? (
        <>
          <Section title={t('updatesTitle')}>
            <div className="atlas-summary">
              <span className="atlas-summary-number">{updateCount}</span>
              <span className="atlas-summary-label">{t('update')}</span>
            </div>
            <button type="button" className="atlas-btn atlas-btn-block" onClick={() => { void controller.checkUpdates() }} disabled={updates.status === 'loading'}>
              {updates.status === 'loading' ? <span className="atlas-spinner" aria-hidden="true" /> : <IconRefresh size={13} />}
              {updates.status === 'loading' ? t('checking') : t('checkUpdates')}
            </button>
            {updates.checkedAt === null ? null : <p className="atlas-rail-muted">{t('checkedAt', { when: formatRelative(updates.checkedAt, controller.language()) })}</p>}
          </Section>
        </>
      ) : null}
    </aside>
  )
}

function MarketRow({ t, controller, entry, listing, language, selected, favorites, resolveText }) {
  const title = entryTitle(entry, resolveText)
  const description = entryDescription(entry, resolveText)
  const version = presentedVersion(entry)
  const update = updateCandidate(entry)
  const category = entry.metadata?.category === undefined ? undefined : listing?.metadata?.categories?.[entry.metadata.category]
  const labelNames = (entry.metadata?.labels ?? [])
    .map(id => listing?.metadata?.labels?.[id])
    .filter(Boolean)
    .slice(0, 2)
    .map(declaration => resolveText(declaration.title))
  const meta = [
    entry.author,
    version === undefined ? undefined : `v${version.version}`,
    version === undefined ? undefined : formatDate(version.publishTimestamp, language),
  ].filter(Boolean).join(' · ')
  const isSelected = selected?.kind === 'market' && selected.name === entry.name
  const installed = entry.installation.status !== 'not-installed'
  const compatible = version === undefined || versionCompatible(version)
  return (
    <li className="atlas-row" data-selected={isSelected ? 'true' : undefined}>
      <button type="button" className="atlas-row-main" onClick={() => { controller.select('market', entry.name) }} aria-current={isSelected ? 'true' : undefined}>
        <PluginIcon src={entry.icon} title={title} />
        <span className="atlas-row-text">
          <span className="atlas-row-title-line">
            <span className="atlas-row-title">{title}</span>
            {installed ? <Tag tone={entry.installation.status === 'update-available' ? 'warning' : 'success'}>{t(entry.installation.status === 'update-available' ? 'update' : entry.installation.status === 'provided' ? 'providedByDsh' : entry.installation.status === 'different-version' ? 'differentVersion' : 'installed')}</Tag> : null}
            {compatible ? null : <Tag tone="warning">{t('incompatible', { runtime: version.compatibility.runtimeVersion })}</Tag>}
          </span>
          {description === '' ? null : <span className="atlas-row-desc">{truncate(description, 190)}</span>}
          <span className="atlas-row-meta">
            <span>{meta}</span>
            {category === undefined ? null : <span className="atlas-row-meta-sep">{resolveText(category.title)}</span>}
            {labelNames.map(label => <span key={label} className="atlas-row-label">{label}</span>)}
          </span>
        </span>
      </button>
      <span className="atlas-row-actions">
        <button
          type="button"
          className="atlas-icon-btn atlas-star"
          data-on={favorites.includes(entry.name) ? 'true' : undefined}
          aria-label={favorites.includes(entry.name) ? t('unfavorite') : t('favorite')}
          aria-pressed={favorites.includes(entry.name)}
          onClick={() => { controller.toggleFavorite(entry.name) }}
        >
          <IconStar size={13} filled={favorites.includes(entry.name)} />
        </button>
        {update !== undefined ? (
          <button type="button" className="atlas-btn atlas-btn-sm atlas-btn-outline" onClick={() => { controller.beginUpdate(entry.name, update.version) }}>
            {t('update')}
          </button>
        ) : installed ? null : (
          <button
            type="button"
            className="atlas-btn atlas-btn-sm atlas-btn-primary"
            disabled={!compatible}
            title={compatible ? undefined : t('incompatible', { runtime: version?.compatibility?.runtimeVersion ?? '' })}
            onClick={() => { controller.beginInstall(entry.name) }}
          >
            {t('install')}
          </button>
        )}
      </span>
    </li>
  )
}

function BundleRow({ t, controller, bundle, updates, busy, selected, language, favorites, resolveText }) {
  const title = bundleTitle(bundle, resolveText)
  const description = bundleDescription(bundle, resolveText)
  const status = bundleStatus(bundle)
  const rowBusy = busy[bundle.name] !== undefined
  const readOnly = bundle.readOnlyReason !== undefined
  const isSelected = selected?.kind === 'installed' && selected.name === bundle.name
  const update = updates.items[bundle.name]
  const rows = bundle.rows?.length ?? 0
  return (
    <li className="atlas-row" data-selected={isSelected ? 'true' : undefined}>
      <button type="button" className="atlas-row-main" onClick={() => { controller.select('installed', bundle.name) }} aria-current={isSelected ? 'true' : undefined}>
        <PluginIcon src={bundle.meta?.icon} title={title} />
        <span className="atlas-row-text">
          <span className="atlas-row-title-line">
            <span className="atlas-row-title">{title}</span>
            <Tag tone={status === 'active' ? 'success' : status === 'available' ? 'info' : status === 'error' ? 'error' : 'neutral'}>{t(statusLabelKey(status))}</Tag>
            {update?.status === 'listed' ? <Tag tone="warning">{t('update')}</Tag> : null}
          </span>
          {description === '' ? null : <span className="atlas-row-desc">{truncate(description, 190)}</span>}
          <span className="atlas-row-meta">
            <span className="atlas-mono">{bundle.name}</span>
            {bundle.version === undefined ? null : <span>v{bundle.version}</span>}
            {rows === 0 ? null : <span>{t('rowCount', { count: rows })}</span>}
          </span>
        </span>
      </button>
      <span className="atlas-row-actions">
        <button
          type="button"
          className="atlas-icon-btn atlas-star"
          data-on={favorites.includes(bundle.name) ? 'true' : undefined}
          aria-label={favorites.includes(bundle.name) ? t('unfavorite') : t('favorite')}
          aria-pressed={favorites.includes(bundle.name)}
          onClick={() => { controller.toggleFavorite(bundle.name) }}
        >
          <IconStar size={13} filled={favorites.includes(bundle.name)} />
        </button>
        {readOnly ? <span className="atlas-row-note">{t('managedElsewhere')}</span> : (
          <Switch
            checked={bundle.enabled}
            disabled={rowBusy}
            label={t('toggleBundle', { name: title })}
            onChange={(enabled) => { void controller.setBundleEnabled(bundle.name, enabled) }}
          />
        )}
      </span>
    </li>
  )
}

function UpdateRow({ t, controller, bundle, item, selected, language, resolveText }) {
  const title = bundleTitle(bundle, resolveText)
  const candidate = item?.status === 'listed' ? item.candidate : undefined
  const isSelected = selected?.kind === 'installed' && selected.name === bundle.name
  return (
    <li className="atlas-row" data-selected={isSelected ? 'true' : undefined}>
      <button type="button" className="atlas-row-main" onClick={() => { controller.select('installed', bundle.name) }}>
        <PluginIcon src={bundle.meta?.icon} title={title} />
        <span className="atlas-row-text">
          <span className="atlas-row-title-line">
            <span className="atlas-row-title">{title}</span>
            <Tag tone="warning">{t('update')}</Tag>
            {candidate === undefined ? null : isPrerelease(candidate.version) ? <Tag tone="neutral">{t('prerelease')}</Tag> : null}
          </span>
          <span className="atlas-row-desc">
            {candidate === undefined
              ? t('updateCheckFailed')
              : `${bundle.version ?? '—'} → ${candidate.version}${candidate.publishedAt === undefined ? '' : ` · ${formatIsoDate(candidate.publishedAt, language)}`}`}
          </span>
          <span className="atlas-row-meta"><span className="atlas-mono">{bundle.name}</span></span>
        </span>
      </button>
      <span className="atlas-row-actions">
        {candidate === undefined ? null : (
          <button type="button" className="atlas-btn atlas-btn-sm atlas-btn-primary" onClick={() => { controller.beginUpdate(bundle.name, candidate.version) }}>
            {t('updateNow')}
          </button>
        )}
      </span>
    </li>
  )
}

function ListHead({ t, controller, lens, listing, queryDraft, filterText, sort, category, labels, resolveText, resultCount }) {
  const isDiscover = lens === 'discover'
  const searchValue = isDiscover ? queryDraft : filterText
  const onSearch = (text) => {
    if (isDiscover) controller.setQueryText(text)
    else controller.setFilterText(text)
  }
  const onClearSearch = () => {
    if (isDiscover) controller.clearSearch()
    else controller.setFilterText('')
  }
  const chips = []
  if (isDiscover && listing !== null) {
    if (category !== null) {
      const declaration = listing.metadata?.categories?.[category]
      chips.push({ key: `category:${category}`, label: declaration === undefined ? category : resolveText(declaration.title), remove: () => { controller.setCategory(null) } })
    }
    for (const id of labels) {
      const declaration = listing.metadata?.labels?.[id]
      chips.push({ key: `label:${id}`, label: declaration === undefined ? id : resolveText(declaration.title), remove: () => { controller.toggleLabel(id) } })
    }
  }
  return (
    <div className="atlas-list-head">
      <div className="atlas-list-tools">
        <SearchField
          value={searchValue}
          placeholder={isDiscover ? t('searchCatalog') : lens === 'installed' ? t('searchInstalled') : lens === 'health' ? t('searchHealth') : t('searchUpdates')}
          onChange={onSearch}
          onClear={onClearSearch}
          t={t}
        />
        {isDiscover ? (
          <Segmented
            value={sort}
            onChange={(next) => { controller.setSort(next) }}
            label={t('sortRecommended')}
            options={[{ id: 'recommended', label: t('sortRecommended') }, { id: 'newest', label: t('sortNewest') }]}
          />
        ) : null}
      </div>
      <div className="atlas-list-sub">
        <span className="atlas-list-count">
          {isDiscover ? t('resultsCount', { count: resultCount }) : lens === 'installed' ? t('installedCount', { count: resultCount }) : lens === 'health' ? t('attentionCount', { count: resultCount }) : t('updateAvailable', { count: resultCount })}
        </span>
        {chips.length === 0 ? null : (
          <span className="atlas-active-filters">
            {chips.map(chip => (
              <button key={chip.key} type="button" className="atlas-filter-chip" onClick={chip.remove}>
                {chip.label}<IconClose size={9} />
              </button>
            ))}
            <button type="button" className="atlas-filter-clear" onClick={() => { controller.clearFilters() }}>{t('clearFilters')}</button>
          </span>
        )}
        {isDiscover && listing?.status === 'loading' ? <span className="atlas-inline-loading"><span className="atlas-spinner" aria-hidden="true" />{t('loadingCatalog')}</span> : null}
      </div>
    </div>
  )
}

function DiscoverList({ t, controller, listing, sources, language, selected, favorites, resolveText, queryDraft, filterText, sort, category, labels }) {
  if (sources.status === 'unavailable') {
    const restart = sources.error?.kind === 'restart'
    return (
      <EmptyState
        icon={<IconAlert size={22} />}
        title={t('marketUnavailableTitle')}
        body={restart ? t('marketRestart') : sources.error?.kind === 'service' ? sources.error.message : t('marketUnavailableBody')}
        action={(
          <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.enableMarket() }} disabled={sources.enabling}>
            {sources.enabling ? t('enablingMarket') : t('enableMarket')}
          </button>
        )}
      />
    )
  }
  if (sources.status === 'loading' && listing === null) return <SkeletonRows />
  if (sources.status === 'error') {
    return (
      <EmptyState
        icon={<IconAlert size={22} />}
        title={t('indexError')}
        body={sources.error?.message ?? t('errorFetchFailed')}
        action={<button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.loadSources() }}>{t('retry')}</button>}
      />
    )
  }
  if (sources.selected === null) {
    return (
      <EmptyState
        icon={<AtlasGlyph size={30} />}
        title={t('catalogEmpty')}
        body={t('catalogEmptyBody')}
        action={(
          <div className="atlas-empty-buttons">
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.addCommunitySource() }} disabled={sources.status !== 'ready' || sources.saving}>
              <IconPlus size={13} />{t('addCommunity')}
            </button>
            <button type="button" className="atlas-btn" onClick={() => { controller.openSources() }}>{t('addSource')}</button>
          </div>
        )}
      />
    )
  }
  if (listing === null) return <SkeletonRows />
  if (listing.status === 'loading' && listing.entries.length === 0) return <SkeletonRows />
  if (listing.failure !== null) {
    return (
      <div className="atlas-list-error">
        <div className="atlas-error-box" role="alert">
          <IconAlert size={15} />
          <span>{listing.failure.message ?? t('errorFetchFailed')}</span>
        </div>
        <button type="button" className="atlas-btn" onClick={() => { controller.retryListing() }}>{t('retry')}</button>
      </div>
    )
  }
  if (listing.total === 0) {
    return (
      <EmptyState
        icon={<IconSearch size={22} />}
        title={t('noResults')}
        body={t('noResultsBody')}
        action={<button type="button" className="atlas-btn" onClick={() => { controller.clearFilters() }}>{t('clearFilters')}</button>}
      />
    )
  }
  return (
    <>
      {listing.status === 'loading' ? <span className="atlas-progress" aria-hidden="true" /> : null}
      <ul className="atlas-rows" aria-busy={listing.status === 'loading'}>
        {listing.entries.map(entry => (
          <MarketRow key={entry.name} t={t} controller={controller} entry={entry} listing={listing} language={language} selected={selected} favorites={favorites} resolveText={resolveText} />
        ))}
      </ul>
      {listing.nextOffset === null ? null : (
        <div className="atlas-load-more">
          <button type="button" className="atlas-btn" onClick={() => { void controller.loadMore() }} disabled={listing.status !== 'ready'}>
            {listing.status === 'more' ? <span className="atlas-spinner" aria-hidden="true" /> : <IconChevronDown size={13} />}
            {listing.status === 'more' ? t('loadingMore') : t('loadMore')}
          </button>
        </div>
      )}
    </>
  )
}

function InstalledList({ t, controller, profile, updates, busy, language, selected, favorites, resolveText, filterText, profileGroup, setProfileGroup }) {
  const deferred = useDeferredValue(filterText)
  const groups = useMemo(() => {
    const query = deferred.trim().toLowerCase()
    const matches = profile.bundles.filter((bundle) => {
      if (!isListableBundle(bundle)) return false
      const status = bundleStatus(bundle)
      if (profileGroup === 'active' && status !== 'active') return false
      if (profileGroup === 'inactive' && status !== 'inactive') return false
      if (profileGroup === 'available' && status !== 'available') return false
      if (profileGroup === 'problems' && status !== 'error') return false
      if (query === '') return true
      return bundleHaystack(bundle, resolveText).toLowerCase().includes(query)
    })
    const buckets = { active: [], inactive: [], available: [], problems: [] }
    for (const bundle of matches) {
      const status = bundleStatus(bundle) === 'error' ? 'problems' : bundleStatus(bundle)
      buckets[status].push(bundle)
    }
    return buckets
  }, [profile.bundles, profileGroup, deferred, resolveText])
  if (profile.status === 'loading' && profile.bundles.filter(isListableBundle).length === 0) return <SkeletonRows />
  if (profile.status === 'error') {
    return (
      <EmptyState
        icon={<IconAlert size={22} />}
        title={t('profileError')}
        body={profile.error?.message ?? t('errorUnknown')}
        action={<button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.loadProfile() }}>{t('retry')}</button>}
      />
    )
  }
  if (profile.bundles.filter(isListableBundle).length === 0) {
    return (
      <EmptyState
        icon={<AtlasGlyph size={30} />}
        title={t('noInstalled')}
        body={t('noInstalledBody')}
        action={<button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { controller.setLens('discover') }}>{t('lensDiscover')}</button>}
      />
    )
  }
  const total = Object.values(groups).reduce((sum, items) => sum + items.length, 0)
  if (total === 0) {
    return (
      <EmptyState
        icon={<IconSearch size={22} />}
        title={t('noResults')}
        body={t('noResultsBody')}
        action={<button type="button" className="atlas-btn" onClick={() => { controller.setFilterText(''); setProfileGroup('all') }}>{t('clearFilters')}</button>}
      />
    )
  }
  return (
    <div className="atlas-groups">
      {['active', 'inactive', 'available', 'problems'].map((group) => {
        const items = groups[group]
        if (items.length === 0) return null
        const title = group === 'active' ? t('groupActive') : group === 'inactive' ? t('groupInactive') : group === 'available' ? t('groupAvailable') : t('groupProblems')
        return (
          <section key={group} className="atlas-group">
            <h3 className="atlas-group-title">{title}<span>{items.length}</span></h3>
            <ul className="atlas-rows">
              {items.map(bundle => (
                <BundleRow key={bundle.name} t={t} controller={controller} bundle={bundle} updates={updates} busy={busy} selected={selected} language={language} favorites={favorites} resolveText={resolveText} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

function HealthCard({ label, value, tone, hint }) {
  return (
    <div className="atlas-health-card" data-tone={tone}>
      <span className="atlas-health-value">{value}</span>
      <span className="atlas-health-label">{label}</span>
      {hint === undefined ? null : <span className="atlas-health-hint">{hint}</span>}
    </div>
  )
}

function healthIssueLabel(issue, t) {
  switch (issue.kind) {
    case 'error': return t('issueError')
    case 'missing': return t('issueMissing')
    case 'disabled': return t('issueDisabled')
    case 'update': return t('issueUpdate')
    case 'update-error': return t('issueUpdateError')
    case 'row-failed': return t('issueRowFailed')
    default: return issue.kind
  }
}

function HealthRow({ t, controller, bundle, issues, busy, bulk, selected, resolveText, onRestart }) {
  const title = bundleTitle(bundle, resolveText)
  const status = bundleStatus(bundle)
  const rowBusy = busy[bundle.name] !== undefined || bulk !== null
  const readOnly = bundle.readOnlyReason !== undefined
  const isSelected = selected?.kind === 'installed' && selected.name === bundle.name
  const updateIssue = issues.find(issue => issue.kind === 'update')
  const updateErrorIssue = issues.find(issue => issue.kind === 'update-error')
  const disabledIssue = issues.find(issue => issue.kind === 'disabled')
  const errorIssue = issues.find(issue => issue.kind === 'error' || issue.kind === 'missing')
  return (
    <li className="atlas-health-row" data-selected={isSelected ? 'true' : undefined}>
      <button type="button" className="atlas-health-main" onClick={() => { controller.select('installed', bundle.name) }} aria-current={isSelected ? 'true' : undefined}>
        <PluginIcon src={bundle.meta?.icon} title={title} />
        <span className="atlas-health-text">
          <span className="atlas-health-title-line">
            <span className="atlas-health-title">{title}</span>
            <Tag tone={status === 'active' ? 'success' : status === 'error' ? 'error' : 'neutral'}>{t(statusLabelKey(status))}</Tag>
          </span>
          <span className="atlas-health-meta">
            <span className="atlas-mono">{bundle.name}</span>
            {bundle.version === undefined ? null : <span>v{bundle.version}</span>}
            {readOnly ? <span>{t('managedElsewhere')}</span> : null}
          </span>
          <span className="atlas-health-issues">
            {issues.map(issue => (
              <span key={`${issue.kind}:${issue.rowId ?? ''}`} className="atlas-health-issue" data-kind={issue.kind}>
                {healthIssueLabel(issue, t)}
                {issue.rowId === undefined ? null : <code className="atlas-health-rowid">{issue.rowId}</code>}
                {issue.detail === undefined ? null : <span className="atlas-health-detail">{truncate(issue.detail, 120)}</span>}
                {issue.candidate === undefined ? null : <span className="atlas-health-detail">{issue.candidate.version}</span>}
              </span>
            ))}
          </span>
        </span>
      </button>
      <span className="atlas-health-actions">
        {updateIssue?.candidate === undefined ? null : (
          <button type="button" className="atlas-btn atlas-btn-sm atlas-btn-primary" disabled={rowBusy} onClick={() => { controller.beginUpdate(bundle.name, updateIssue.candidate.version) }}>
            {t('updateNow')}
          </button>
        )}
        {disabledIssue === undefined ? null : (
          <button type="button" className="atlas-btn atlas-btn-sm" disabled={readOnly || rowBusy} onClick={() => { void controller.setBundleEnabled(bundle.name, true) }}>
            {t('enable')}
          </button>
        )}
        {errorIssue === undefined ? null : (
          <button type="button" className="atlas-btn atlas-btn-sm" disabled={rowBusy} onClick={() => { controller.select('installed', bundle.name) }}>
            {t('openDetails')}
          </button>
        )}
        {errorIssue === undefined || disabledIssue !== undefined || readOnly || bundle.name === 'dsh-plugin-atlas' ? null : (
          <button type="button" className="atlas-btn atlas-btn-sm atlas-btn-quiet" disabled={rowBusy} onClick={() => { onRestart(bundle) }}>
            {t('restart')}
          </button>
        )}
        {updateErrorIssue === undefined ? null : (
          <button type="button" className="atlas-btn atlas-btn-sm" disabled={rowBusy} onClick={() => { void controller.checkUpdates() }}>
            {t('retry')}
          </button>
        )}
      </span>
    </li>
  )
}

function RestartConfirm({ t, controller, target, busy, resolveText, onCancel, onDone }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape' && !busy) onCancel()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [busy, onCancel])
  const title = bundleTitle(target, resolveText)
  const confirm = async () => {
    if (busy) return
    await controller.restartBundle(target.name)
    onDone()
  }
  return (
    <div className="atlas-overlay" onMouseDown={(event) => { if (!busy && event.target === event.currentTarget) onCancel() }}>
      <section className="atlas-confirm" role="dialog" aria-modal="true" aria-labelledby="atlas-restart-title">
        <h2 className="atlas-confirm-title" id="atlas-restart-title">{t('restartTitle', { name: title })}</h2>
        <p className="atlas-confirm-body">{t('restartBody')}</p>
        <div className="atlas-confirm-actions">
          <button type="button" className="atlas-btn" onClick={onCancel} disabled={busy}>{t('cancel')}</button>
          <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void confirm() }} disabled={busy}>
            {busy ? t('restarting') : t('restart')}
          </button>
        </div>
      </section>
    </div>
  )
}

function HealthList({ t, controller, profile, updates, busy, bulk, language, selected, resolveText, filterText }) {
  const [copied, setCopied] = useState(false)
  const [restartTarget, setRestartTarget] = useState(null)
  const [bulkConfirm, setBulkConfirm] = useState(false)
  const batchTargets = controller.batchUpdateTargets()
  const counts = healthCounts(profile, updates)
  const entries = healthEntries(profile, updates)
  const query = filterText.trim().toLowerCase()
  const visible = query === ''
    ? entries
    : entries.filter(({ bundle }) => bundleHaystack(bundle, resolveText).toLowerCase().includes(query))

  const copy = async () => {
    const ok = await copyText(controller.healthReport())
    if (!ok) return
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  if (profile.status === 'loading' && profile.bundles.length === 0) return <SkeletonRows />
  if (profile.status === 'error') {
    return (
      <EmptyState
        icon={<IconAlert size={22} />}
        title={t('profileError')}
        body={profile.error?.message ?? t('errorUnknown')}
        action={<button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.loadProfile() }}>{t('retry')}</button>}
      />
    )
  }
  return (
    <div className="atlas-health">
      <section className="atlas-health-summary">
        <HealthCard label={t('healthActive')} value={counts.active} tone="success" />
        <HealthCard label={t('healthDisabled')} value={counts.disabled} tone="neutral" />
        <HealthCard
          label={t('healthProblems')}
          value={counts.problems}
          tone={counts.problems > 0 ? 'error' : 'neutral'}
          hint={counts.rowProblems > 0 ? t('healthRows', { count: counts.rowProblems }) : undefined}
        />
        <HealthCard label={t('healthUpdates')} value={counts.updates} tone={counts.updates > 0 ? 'warning' : 'neutral'} />
      </section>
      <div className="atlas-health-toolbar">
        <button type="button" className="atlas-btn atlas-btn-sm" onClick={copy}>{copied ? t('copied') : t('copyHealthReport')}</button>
        <button
          type="button"
          className="atlas-btn atlas-btn-sm"
          disabled={counts.disabled === 0 || bulk !== null}
          onClick={() => { void controller.enableDisabledUserBundles() }}
        >
          {bulk?.kind === 'enable' ? t('bulkEnabling', { done: bulk.done, total: bulk.total }) : t('enableDisabled', { count: counts.disabled })}
        </button>
        <button
          type="button"
          className="atlas-btn atlas-btn-sm atlas-btn-primary"
          disabled={batchTargets.length === 0 || bulk !== null || controller.state.update !== null}
          onClick={() => { setBulkConfirm(true) }}
        >
          {t('bulkUpdateAll', { count: batchTargets.length })}
        </button>
      </div>
      {entries.length === 0 ? (
        <EmptyState
          icon={<AtlasGlyph size={30} />}
          title={t('healthAllGood')}
          body={t('healthAllGoodBody')}
          action={<button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { controller.setLens('installed') }}>{t('lensInstalled')}</button>}
        />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<IconSearch size={22} />}
          title={t('noResults')}
          body={t('noResultsBody')}
          action={<button type="button" className="atlas-btn" onClick={() => { controller.setFilterText('') }}>{t('clearFilters')}</button>}
        />
      ) : (
        <ul className="atlas-rows atlas-health-rows">
          {visible.map(({ bundle, issues }) => (
            <HealthRow key={bundle.name} t={t} controller={controller} bundle={bundle} issues={issues} busy={busy} bulk={bulk} selected={selected} resolveText={resolveText} onRestart={setRestartTarget} />
          ))}
        </ul>
      )}
      {restartTarget === null ? null : (
        <RestartConfirm
          t={t}
          controller={controller}
          target={restartTarget}
          busy={busy[restartTarget.name] !== undefined}
          resolveText={resolveText}
          onCancel={() => setRestartTarget(null)}
          onDone={() => setRestartTarget(null)}
        />
      )}
      {bulkConfirm ? (
        <BulkUpdateConfirm
          t={t}
          count={batchTargets.length}
          onCancel={() => setBulkConfirm(false)}
          onConfirm={() => { setBulkConfirm(false); void controller.updateAll() }}
        />
      ) : null}
    </div>
  )
}

function UpdatesList({ t, controller, profile, updates, bulk, language, selected, resolveText, filterText }) {
  const deferred = useDeferredValue(filterText)
  const [bulkConfirm, setBulkConfirm] = useState(false)
  const batchTargets = controller.batchUpdateTargets()
  const targets = controller.updateTargets()
  const items = updates.items
  const query = deferred.trim().toLowerCase()
  const withUpdates = profile.bundles.filter((bundle) => {
    const item = items[bundle.name]
    if (item?.status !== 'listed') return false
    if (query !== '') return bundleHaystack(bundle, resolveText).toLowerCase().includes(query)
    return true
  })
  const failures = profile.bundles.filter((bundle) => {
    const item = items[bundle.name]
    if (item?.status !== 'error') return false
    if (query !== '') return bundleHaystack(bundle, resolveText).toLowerCase().includes(query)
    return true
  })
  if (updates.status === 'error') {
    return (
      <EmptyState
        icon={<IconAlert size={22} />}
        title={t('updatesUnavailable')}
        body={updates.error?.message ?? t('errorUnknown')}
        action={<button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.checkUpdates() }}>{t('retry')}</button>}
      />
    )
  }
  if (updates.status === 'loading' && Object.keys(items).length === 0) return <SkeletonRows />
  if (targets.length === 0) {
    return <EmptyState icon={<IconDownload size={22} />} title={t('noUpdateTargets')} body={t('gitUpdateHint')} />
  }
  if (withUpdates.length === 0 && failures.length === 0 && updates.status === 'ready') {
    return (
      <EmptyState
        icon={<IconStar size={22} filled />}
        title={t('updatesEmpty')}
        body={t('updatesEmptyBody', { count: String(updates.checkedCount ?? targets.length) })}
        action={<button type="button" className="atlas-btn" onClick={() => { void controller.checkUpdates() }}>{t('checkUpdates')}</button>}
      />
    )
  }
  return (
    <div className="atlas-updates">
      <div className="atlas-updates-toolbar">
        <button
          type="button"
          className="atlas-btn atlas-btn-sm atlas-btn-primary"
          disabled={batchTargets.length === 0 || bulk !== null || controller.state.update !== null}
          onClick={() => { setBulkConfirm(true) }}
        >
          {t('bulkUpdateAll', { count: batchTargets.length })}
        </button>
      </div>
      <div className="atlas-groups">
      {withUpdates.length === 0 ? null : (
        <section className="atlas-group">
          <h3 className="atlas-group-title">{t('updateAvailable', { count: withUpdates.length })}</h3>
          <ul className="atlas-rows">
            {withUpdates.map(bundle => (
              <UpdateRow key={bundle.name} t={t} controller={controller} bundle={bundle} item={items[bundle.name]} selected={selected} language={language} resolveText={resolveText} />
            ))}
          </ul>
        </section>
      )}
      {failures.length === 0 ? null : (
        <section className="atlas-group">
          <h3 className="atlas-group-title">{t('updateCheckFailed')}<span>{failures.length}</span></h3>
          <ul className="atlas-rows">
            {failures.map(bundle => (
              <li key={bundle.name} className="atlas-row atlas-row-error">
                <span className="atlas-row-main atlas-row-main-static">
                  <PluginIcon src={bundle.meta?.icon} title={bundleTitle(bundle, resolveText)} />
                  <span className="atlas-row-text">
                    <span className="atlas-row-title">{bundleTitle(bundle, resolveText)}</span>
                    <span className="atlas-row-desc">{items[bundle.name]?.failure?.message ?? t('errorUnknown')}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
      </div>
      {bulkConfirm ? (
        <BulkUpdateConfirm
          t={t}
          count={batchTargets.length}
          onCancel={() => setBulkConfirm(false)}
          onConfirm={() => { setBulkConfirm(false); void controller.updateAll() }}
        />
      ) : null}
    </div>
  )
}

function ListPane({ t, controller, lens, sources, listing, profile, updates, busy, bulk, queryDraft, filterText, sort, category, labels, language, selected, favorites, resolveText, profileGroup, setProfileGroup }) {
  const installedCount = profile.bundles.filter(bundle => bundle.installed).length
  const onListKeyDown = (event) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    if (!(event.target instanceof HTMLElement) || !event.target.classList.contains('atlas-row-main')) return
    const rows = Array.from(event.currentTarget.querySelectorAll('.atlas-row-main'))
    const index = rows.indexOf(event.target)
    if (index < 0) return
    event.preventDefault()
    const next = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? rows.length - 1
        : event.key === 'ArrowDown'
          ? Math.min(rows.length - 1, index + 1)
          : Math.max(0, index - 1)
    rows[next]?.focus()
  }
  const resultCount = lens === 'discover'
    ? listing?.total ?? 0
    : lens === 'installed'
      ? installedCount
      : lens === 'health'
        ? healthCounts(profile, updates).attention
        : Object.values(updates.items).filter(item => item.status === 'listed').length
  return (
    <main className="atlas-list-pane">
      <ListHead
        t={t} controller={controller} lens={lens} listing={listing} queryDraft={queryDraft} filterText={filterText}
        sort={sort} category={category} labels={labels} resolveText={resolveText} resultCount={resultCount}
      />
      <div className="atlas-list-scroll" onKeyDown={onListKeyDown}>
        {lens === 'discover' ? (
          <DiscoverList t={t} controller={controller} listing={listing} sources={sources} language={language} selected={selected} favorites={favorites} resolveText={resolveText} queryDraft={queryDraft} filterText={filterText} sort={sort} category={category} labels={labels} />
        ) : lens === 'installed' ? (
          <InstalledList t={t} controller={controller} profile={profile} updates={updates} busy={busy} language={language} selected={selected} favorites={favorites} resolveText={resolveText} filterText={filterText} profileGroup={profileGroup} setProfileGroup={setProfileGroup} />
        ) : lens === 'health' ? (
          <HealthList t={t} controller={controller} profile={profile} updates={updates} busy={busy} bulk={bulk} language={language} selected={selected} resolveText={resolveText} filterText={filterText} />
        ) : (
          <UpdatesList t={t} controller={controller} profile={profile} updates={updates} bulk={bulk} language={language} selected={selected} resolveText={resolveText} filterText={filterText} />
        )}
      </div>
    </main>
  )
}

function Statusbar({ t, lens, listing, profile, updates, sources, resolveText, language, onDiagnostics }) {
  const listable = profile.bundles.filter(isListableBundle)
  const installed = listable.filter(bundle => bundle.installed).length
  const active = listable.filter(bundle => bundleStatus(bundle) === 'active').length
  const updateCount = Object.values(updates.items).filter(item => item.status === 'listed').length
  const selectedIndex = sources.indexes.find(index => index.url === sources.selected)
  return (
    <footer className="atlas-statusbar">
      <span className="atlas-status-left">
        {lens === 'discover' ? (
          <>
            <span>{t('resultsCount', { count: listing?.total ?? 0 })}</span>
            <span className="atlas-status-sep">·</span>
            <span>{t('profileCount', { installed, active })}</span>
            {updateCount === 0 ? null : <><span className="atlas-status-sep">·</span><span>{t('updateAvailable', { count: updateCount })}</span></>}
          </>
        ) : lens === 'installed' ? (
          <span>{t('profileCount', { installed, active })}</span>
        ) : lens === 'health' ? (
          <span>{t('attentionCount', { count: healthCounts(profile, updates).attention })}</span>
        ) : (
          <span>{t('updateAvailable', { count: updateCount })}</span>
        )}
      </span>
      <span className="atlas-status-right">
        {lens === 'discover' && listing?.fetchedAt !== undefined && listing?.fetchedAt !== null ? (
          <span>{t('lastUpdated', { when: formatRelative(listing.fetchedAt, language) })}</span>
        ) : null}
        {lens === 'updates' && updates.checkedAt !== null ? <span>{t('checkedAt', { when: formatRelative(updates.checkedAt, language) })}</span> : null}
        {lens === 'installed' || selectedIndex === undefined ? null : <span className="atlas-status-source">{resolveText(selectedIndex.title ?? selectedIndex.url)}</span>}
        <button type="button" className="atlas-status-diagnostics" onClick={onDiagnostics}>{t('diagnostics')}</button>
        <span className="atlas-status-dot" aria-hidden="true" />
        <span>{t('managedBy')}</span>
      </span>
    </footer>
  )
}

/**
 * The Atlas main-panel component. Props are assembled by the slot renderer:
 * the locale seat (`t`, `useLocale`), the injected controller, and the
 * `useAtlas` selector hook bound from `hooks.atlas`.
 */
export function AtlasPanel(props) {
  const { t, controller, resolveText } = props
  const lens = props.useAtlas(state => state.lens)
  const sources = props.useAtlas(state => state.sources)
  const listing = props.useAtlas(state => state.listing)
  const profile = props.useAtlas(state => state.profile)
  const updates = props.useAtlas(state => state.updates)
  const selected = props.useAtlas(state => state.selected)
  const install = props.useAtlas(state => state.install)
  const installOpen = props.useAtlas(state => state.installOpen)
  const update = props.useAtlas(state => state.update)
  const paletteOpen = props.useAtlas(state => state.paletteOpen)
  const sourcesOpen = props.useAtlas(state => state.sourcesOpen)
  const inspectorOpen = props.useAtlas(state => state.inspectorOpen)
  const railOpen = props.useAtlas(state => state.railOpen)
  const queryDraft = props.useAtlas(state => state.queryDraft)
  const filterText = props.useAtlas(state => state.filterText)
  const sort = props.useAtlas(state => state.sort)
  const category = props.useAtlas(state => state.category)
  const labels = props.useAtlas(state => state.labels)
  const preferences = props.useAtlas(state => state.preferences)
  const busy = props.useAtlas(state => state.busy)
  const details = props.useAtlas(state => state.details)
  const bulk = props.useAtlas(state => state.bulk)
  const updateCount = useMemo(() => Object.values(updates.items).filter(item => item.status === 'listed').length, [updates.items])
  const language = props.useLocale(state => state.active)
  const [profileGroup, setProfileGroup] = useState('all')
  const [diagnosticsOpen, setDiagnosticsOpen] = useState(false)
  const hasUpdate = update !== null

  useEffect(() => { controller.boot() }, [controller])
  useEffect(() => {
    if (lens !== 'installed' && profileGroup !== 'all') setProfileGroup('all')
  }, [lens, profileGroup])
  useEffect(() => {
    if (selected === null) return
    controller.ensureDetail(selected.kind, selected.name, language)
  }, [controller, selected, language, listing?.fetchedAt, profile.bundles])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (paletteOpen || sourcesOpen || installOpen || hasUpdate) return
      const narrow = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 1140px)').matches
      if (!narrow) return
      if (railOpen) {
        controller.toggleRail(false)
        return
      }
      if (inspectorOpen) controller.closeInspector()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [paletteOpen, sourcesOpen, installOpen, hasUpdate, railOpen, inspectorOpen, controller])

  useEffect(() => {
    if (!inspectorOpen) return undefined
    const narrow = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 1140px)').matches
    if (!narrow || installOpen || hasUpdate) return undefined
    const frame = requestAnimationFrame(() => { document.querySelector('.atlas-inspector-close')?.focus() })
    return () => cancelAnimationFrame(frame)
  }, [inspectorOpen, selected, installOpen, hasUpdate])

  useEffect(() => {
    if (!railOpen) return undefined
    const narrow = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 880px)').matches
    if (!narrow) return undefined
    const frame = requestAnimationFrame(() => {
      document.querySelector('.atlas-rail .atlas-source, .atlas-rail .atlas-nav-item')?.focus()
    })
    return () => cancelAnimationFrame(frame)
  }, [railOpen])

  return (
    <div className="atlas-root" data-atlas-root data-rail-open={railOpen ? 'true' : undefined} data-inspector-open={inspectorOpen ? 'true' : undefined}>
      <Topbar t={t} controller={controller} lens={lens} listing={listing} profile={profile} updates={updates} updateCount={updateCount} install={install} railOpen={railOpen} />
      <div className="atlas-workspace">
        <div className="atlas-backdrop" aria-hidden="true" onClick={() => { controller.toggleRail(false); controller.closeInspector() }} />
        <Rail
          t={t} controller={controller} lens={lens} sources={sources} listing={listing} profile={profile} updates={updates}
          updateCount={updateCount} preferences={preferences} resolveText={resolveText} profileGroup={profileGroup} setProfileGroup={setProfileGroup}
        />
        <ListPane
          t={t} controller={controller} lens={lens} sources={sources} listing={listing} profile={profile} updates={updates} busy={busy}
          queryDraft={queryDraft} filterText={filterText} sort={sort} category={category} labels={labels} language={language} bulk={bulk}
          selected={selected} favorites={preferences.favorites} resolveText={resolveText} profileGroup={profileGroup} setProfileGroup={setProfileGroup}
        />
        <AtlasInspector
          t={t} controller={controller} lens={lens} sources={sources} listing={listing} profile={profile} updates={updates}
          selected={selected} install={install} installOpen={installOpen} update={update} language={language} resolveText={resolveText}
          preferences={preferences} details={details} onClose={() => { controller.closeInspector() }} busy={busy}
        />
      </div>
      <Statusbar t={t} lens={lens} listing={listing} profile={profile} updates={updates} sources={sources} resolveText={resolveText} language={language} onDiagnostics={() => setDiagnosticsOpen(true)} />
      {paletteOpen ? <AtlasPalette t={t} controller={controller} listing={listing} profile={profile} preferences={preferences} resolveText={resolveText} language={language} /> : null}
      {sourcesOpen ? <SourcesDialog t={t} controller={controller} sources={sources} resolveText={resolveText} /> : null}
      {diagnosticsOpen ? <DiagnosticsDialog t={t} controller={controller} sources={sources} onClose={() => setDiagnosticsOpen(false)} /> : null}
      {bulk?.kind === 'update' ? <BulkUpdateOverlay t={t} controller={controller} bulk={bulk} resolveText={resolveText} /> : null}
    </div>
  )
}

/** The sidebar icon: same orbit mark, sized and highlighted by the host rail. */
export function AtlasPanelIcon({ size = 18, active = false }) {
  return <AtlasGlyph size={size} active={active} />
}
