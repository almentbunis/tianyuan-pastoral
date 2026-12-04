/**
 * Plugin Atlas controller.
 *
 * One plain store owns every fact the workspace shows. It reads the profile
 * through the Host's typed Remotes only and guards each read with an epoch so
 * a slow answer cannot overwrite a newer query, source, or selection. The
 * controller lives at plugin scope (not inside a React component), so switching
 * panels keeps a search, an install, or an update alive.
 */

import { MARKET_BUNDLE, PLUGIN_ID, VERSION } from './meta.js'
import { bundleTitle, healthCounts, healthEntries } from './helpers.js'

export const PANEL_ID = 'atlas'
export const DEFAULT_COMMUNITY_INDEX = 'https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json'

const PREFS_KEY = 'dsh-plugin-atlas:v1'
const PAGE_SIZE = 40
const DETAIL_CACHE_LIMIT = 36
const LOG_LIMIT = 60_000
const SEARCH_DELAY_MS = 260

const INITIAL = Object.freeze({
  booted: false,
  lens: 'discover',
  sources: { status: 'idle', indexes: [], selected: null, error: null, saving: false, enabling: false },
  listing: null,
  queryDraft: '',
  filterText: '',
  sort: 'recommended',
  category: null,
  labels: [],
  profile: { status: 'idle', bundles: [], plugins: [], error: null },
  selected: null,
  details: {},
  install: null,
  installOpen: false,
  update: null,
  updates: { status: 'idle', items: {}, checkedAt: null, error: null, checkedCount: 0 },
  paletteOpen: false,
  sourcesOpen: false,
  inspectorOpen: false,
  railOpen: false,
  toast: null,
  busy: {},
  bulk: null,
  preferences: { favorites: [], recent: [] },
  lastReadAt: null,
})

/** Read a string array from storage without letting a bad value break the workspace. */
function readStrings(value, limit) {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  const out = []
  for (const item of value) {
    if (typeof item !== 'string' || item === '' || seen.has(item)) continue
    seen.add(item)
    out.push(item)
    if (out.length >= limit) break
  }
  return out
}

function readPrefs() {
  try {
    const raw = globalThis.localStorage?.getItem(PREFS_KEY)
    const parsed = raw === null || raw === undefined ? {} : JSON.parse(raw)
    return {
      favorites: readStrings(parsed?.favorites, 80),
      recent: readStrings(parsed?.recent, 8),
      source: typeof parsed?.source === 'string' ? parsed.source : null,
    }
  } catch {
    return { favorites: [], recent: [], source: null }
  }
}

function persistPrefs(preferences, source) {
  try {
    globalThis.localStorage?.setItem(PREFS_KEY, JSON.stringify({
      favorites: preferences.favorites,
      recent: preferences.recent,
      source: source ?? null,
    }))
  } catch {
    // A full or private storage area must not break the workspace.
  }
}

/** A UUID for one install/update request, with a browser fallback. */
function requestId() {
  try {
    if (typeof globalThis.crypto?.randomUUID === 'function') return globalThis.crypto.randomUUID()
    const bytes = new Uint8Array(16)
    globalThis.crypto.getRandomValues(bytes)
    bytes[6] = (bytes[6] & 0x0f) | 0x40
    bytes[8] = (bytes[8] & 0x3f) | 0x80
    const hex = [...bytes].map(byte => byte.toString(16).padStart(2, '0')).join('')
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
  } catch {
    return `atlas-${Date.now()}-${Math.random().toString(16).slice(2)}`
  }
}

function failureOf(error) {
  return {
    code: typeof error?.code === 'string' ? error.code : 'unknown',
    message: typeof error?.message === 'string' ? error.message : String(error ?? ''),
    details: error?.details,
  }
}

function isHttpUrl(text) {
  try {
    const url = new URL(text)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function remoteSort(sort, text) {
  if (sort === 'newest') return { kind: 'published', direction: 'desc' }
  return text === '' ? { kind: 'index' } : { kind: 'relevance' }
}

/** A stable, human-readable key for one detail read. */
export function detailKey(kind, name, version, language) {
  return [kind, name, version ?? '', language].join('\u0000')
}

export class AtlasController {
  constructor(ctx) {
    this.ctx = ctx
    this.state = { ...INITIAL, preferences: { favorites: [], recent: [] } }
    this.listeners = new Set()
    const prefs = readPrefs()
    this.preferences = { favorites: prefs.favorites, recent: prefs.recent }
    this.preferredSource = prefs.source
    this.state = { ...this.state, preferences: { ...this.preferences } }
    this.epochs = { sources: 0, listing: 0, profile: 0, detail: 0, updates: 0 }
    this.detailSeq = new Map()
    this.disposed = false
    this.searchTimer = null
    this.profileTimer = null
    this.listingTimer = null
    this.installSeq = 0
    this.updateSeq = 0
    this.logBuffer = ''
    this.logTimer = null
    this.panelActive = true
    this.pendingSelect = null
    this.failedListing = null
    this.booted = false
    this.bootPromise = null
  }

  // ---- store plumbing ----------------------------------------------------

  getSnapshot = () => this.state

  subscribe = (listener) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  emit() {
    for (const listener of [...this.listeners]) {
      try {
        listener()
      } catch (error) {
        console.error('[plugin-atlas] subscriber crashed:', error)
      }
    }
  }

  patch(next) {
    this.state = { ...this.state, ...next }
    this.emit()
  }

  patchSources(next) {
    this.patch({ sources: { ...this.state.sources, ...next } })
  }

  patchProfile(next) {
    this.patch({ profile: { ...this.state.profile, ...next } })
  }

  patchInstall(next) {
    if (this.state.install === null) return
    this.patch({ install: { ...this.state.install, ...next } })
  }

  patchUpdate(next) {
    if (this.state.update === null) return
    this.patch({ update: { ...this.state.update, ...next } })
  }

  patchUpdates(next) {
    this.patch({ updates: { ...this.state.updates, ...next } })
  }

  patchListing(next) {
    if (this.state.listing === null) return
    this.patch({ listing: { ...this.state.listing, ...next } })
  }

  /** Track whether the Atlas main panel is the visible one. */
  setPanelActive(active) {
    this.panelActive = active === true
  }

  /** True after the plugin context was disposed; late answers do nothing. */
  gone() {
    return this.disposed
  }

  dispose() {
    this.disposed = true
    if (this.searchTimer !== null) clearTimeout(this.searchTimer)
    if (this.profileTimer !== null) clearTimeout(this.profileTimer)
    if (this.listingTimer !== null) clearTimeout(this.listingTimer)
    if (this.logTimer !== null) clearTimeout(this.logTimer)
    this.logBuffer = ''
    this.listeners.clear()
  }

  // ---- public entry points ----------------------------------------------

  /** Turn a rejected Remote promise into the same result union callers expect. */
  async callRemote(operation) {
    try {
      return await operation()
    } catch (error) {
      return { ok: false, error }
    }
  }

  /** One remote service, or undefined when the optional peer is absent. */
  service(name) {
    try {
      return this.ctx.remote?.[name]
    } catch {
      return undefined
    }
  }

  hasMarket() {
    return Boolean(this.service('pluginMarket'))
  }

  marketService() {
    return this.service('pluginMarket')
  }

  /** A safe, copyable snapshot for the diagnostics dialog. */
  diagnostics() {
    let pluginManager = false
    try {
      pluginManager = Boolean(this.ctx.remote?.pluginManager)
    } catch {
      pluginManager = false
    }
    let panelActive = null
    try {
      panelActive = this.ctx.layout?.panelInfo?.getSnapshot?.().activePanelId ?? null
    } catch {
      panelActive = null
    }
    const listing = this.state.listing
    return {
      plugin: PLUGIN_ID,
      version: VERSION,
      panelActive,
      locale: this.language(),
      booted: this.booted,
      window: typeof window === 'undefined' ? null : { href: window.location.href, width: window.innerWidth, height: window.innerHeight },
      userAgent: typeof navigator === 'undefined' ? null : navigator.userAgent,
      services: { pluginManager, pluginMarket: this.hasMarket() },
      sources: {
        status: this.state.sources.status,
        selected: this.state.sources.selected,
        count: this.state.sources.indexes.length,
        enabling: this.state.sources.enabling,
        error: this.state.sources.error,
      },
      profile: {
        status: this.state.profile.status,
        bundles: this.state.profile.bundles.length,
        plugins: this.state.profile.plugins.length,
        error: this.state.profile.error,
      },
      listing: listing === null ? null : {
        url: listing.url,
        status: listing.status,
        entries: listing.entries.length,
        failure: listing.failure,
      },
      details: Object.keys(this.state.details).length,
      updates: { status: this.state.updates.status, checkedAt: this.state.updates.checkedAt },
      install: this.state.install?.phase ?? null,
      logTail: this.logBuffer.slice(-2000),
    }
  }

  /** Enable the official market bundle and wait briefly for its Remote to appear. */
  /** A plain-text snapshot for support; the UI copies it. */
  healthReport() {
    const counts = healthCounts(this.state.profile, this.state.updates)
    const entries = healthEntries(this.state.profile, this.state.updates)
    const lines = [
      'Plugin Atlas health report',
      `v${VERSION} · ${new Date().toISOString()}`,
      `profile: ${this.state.profile.status} · services: manager=${this.service('pluginManager') ? 'yes' : 'no'} market=${this.hasMarket() ? 'yes' : 'no'}`,
      `sources: ${this.state.sources.status} · ${this.state.sources.selected ?? 'none'}`,
      `active ${counts.active} · disabled ${counts.disabled} · problems ${counts.problems} · row problems ${counts.rowProblems} · updates ${counts.updates}`,
    ]
    for (const { bundle, issues } of entries) {
      lines.push('', `${bundleTitle(bundle, text => this.resolveText(text))} (${bundle.name})${bundle.version === undefined ? '' : ` v${bundle.version}`}`)
      for (const issue of issues) {
        const suffix = issue.detail === undefined ? '' : `: ${issue.detail}`
        const candidate = issue.candidate === undefined ? '' : ` -> ${issue.candidate.version}`
        const row = issue.rowId === undefined ? '' : ` [${issue.rowId}]`
        lines.push(`  - ${issue.kind}${row}${suffix}${candidate}`)
      }
    }
    return lines.join('\n')
  }

  /** Enable every disabled, non-official, manageable bundle in one pass. */
  async enableDisabledUserBundles() {
    if (this.state.bulk !== null || this.state.update !== null || this.installActive()) return
    const targets = this.state.profile.bundles.filter(bundle =>
      bundle.installed && !bundle.enabled && !bundle.official && bundle.readOnlyReason === undefined)
    if (targets.length === 0) return
    const total = targets.length
    this.patch({ bulk: { kind: 'enable', total, done: 0, failed: 0 } })
    let done = 0
    let failed = 0
    for (const target of targets) {
      const answer = await this.callRemote(() => this.ctx.remote.pluginManager.setBundleEnabled(target.name, true))
      if (!answer.ok || answer.value?.application === 'failed' || answer.value?.application === 'cancelled') failed += 1
      done += 1
      if (this.gone()) return
      this.patch({ bulk: { kind: 'enable', total, done, failed } })
    }
    this.patch({ bulk: null })
    await this.loadProfile()
    this.refreshListingSoon()
    if (failed > 0) this.toast('error', 'toastBulkEnableFailed', { done: done - failed, failed })
    else this.toast('success', 'toastBulkEnabled', { count: done })
  }

  async enableMarket() {
    if (this.state.sources.enabling) return
    if (this.hasMarket()) {
      await this.loadSources()
      return
    }
    const manager = this.service('pluginManager')
    if (!manager) {
      this.patchSources({ error: { kind: 'service', message: 'pluginManager is not available' } })
      return
    }
    this.patchSources({ enabling: true, error: null })
    const answer = await this.callRemote(() => manager.setBundleEnabled(MARKET_BUNDLE, true))
    if (this.gone()) return
    if (!answer.ok) {
      this.patchSources({ enabling: false, error: { kind: 'service', message: failureOf(answer.error).message } })
      return
    }
    for (let attempt = 0; attempt < 20; attempt += 1) {
      await new Promise(resolve => setTimeout(resolve, 300))
      if (this.gone()) return
      if (this.hasMarket()) {
        this.patchSources({ enabling: false, status: 'idle', error: null })
        await this.loadSources()
        return
      }
    }
    this.patchSources({ enabling: false, status: 'unavailable', error: { kind: 'restart', message: '' } })
  }

  /** Load the workspace once; repeated calls share one boot. */
  boot() {
    if (this.booted || this.disposed) return
    this.booted = true
    this.patch({ booted: true, preferences: { ...this.preferences } })
    void this.loadSources()
    void this.loadProfile()
  }

  /** Read the current language from the locale service. */
  language() {
    try {
      return this.ctx.locale.getLocale().active
    } catch {
      return 'en'
    }
  }

  resolveText(text) {
    try {
      return this.ctx.locale.resolveText(text)
    } catch {
      return typeof text === 'string' ? text : text?.en ?? ''
    }
  }

  entry(name) {
    return this.state.listing?.entries.find(item => item.name === name)
  }

  bundle(name) {
    return this.state.profile.bundles.find(item => item.name === name)
  }

  plugin(entryId) {
    return this.state.profile.plugins.find(item => item.entryId === entryId)
  }

  selectedEntity() {
    const selected = this.state.selected
    if (selected === null) return null
    if (selected.kind === 'market') {
      const entry = this.entry(selected.name)
      return entry === undefined ? { kind: 'market', name: selected.name, missing: true } : { kind: 'market', entry }
    }
    const bundle = this.bundle(selected.name)
    return bundle === undefined ? { kind: 'installed', name: selected.name, missing: true } : { kind: 'installed', bundle }
  }

  // ---- sources -----------------------------------------------------------

  async loadSources(select) {
    const run = ++this.epochs.sources
    const market = this.marketService()
    if (!market) {
      this.patchSources({ status: 'unavailable', indexes: [], selected: null, error: null, saving: false })
      this.patch({ listing: null, lastReadAt: null })
      return
    }
    if (this.state.sources.status === 'idle') this.patchSources({ status: 'loading', error: null })
    const answer = await this.callRemote(() => market.listIndexes())
    if (this.gone() || run !== this.epochs.sources) return
    if (!answer.ok) {
      this.patchSources({ status: 'error', error: failureOf(answer.error) })
      return
    }
    const indexes = Array.isArray(answer.value) ? answer.value : []
    const current = this.state.sources.selected
    const wanted = select ?? current ?? this.preferredSource
    const selected = indexes.some(index => index.url === wanted)
      ? wanted
      : indexes[0]?.url ?? null
    this.preferredSource = selected
    persistPrefs(this.preferences, selected)
    this.patchSources({ status: 'ready', indexes, selected, error: null })
    if (selected === null) {
      this.patch({ listing: null, lastReadAt: null })
      return
    }
    if (this.state.listing?.url === selected && this.state.listing.status === 'ready') return
    await this.loadListing(selected, this.query(), true)
  }

  async addSource(url) {
    if (!this.hasMarket()) {
      this.patchSources({ error: { kind: 'service', message: 'pluginMarket is not available' } })
      return
    }
    if (this.state.sources.status !== 'ready' || this.state.sources.saving) return
    const trimmed = String(url ?? '').trim()
    if (!isHttpUrl(trimmed)) {
      this.patchSources({ error: { kind: 'invalid', message: trimmed } })
      return
    }
    if (this.state.sources.indexes.some(index => index.url === trimmed)) {
      this.patchSources({ error: { kind: 'duplicate', message: trimmed } })
      return
    }
    this.patchSources({ saving: true, error: null })
    const urls = [...this.state.sources.indexes.map(index => index.url), trimmed]
    const answer = await this.callRemote(() => this.marketService().setIndexes(urls))
    if (this.gone()) return
    if (!answer.ok) {
      this.patchSources({ saving: false, error: this.sourceFailure(answer.error) })
      return
    }
    await this.loadSources(trimmed)
    if (!this.gone()) this.patchSources({ saving: false })
  }

  async removeSource(url) {
    if (!this.hasMarket()) {
      this.patchSources({ error: { kind: 'service', message: 'pluginMarket is not available' } })
      return
    }
    if (this.state.sources.status !== 'ready' || this.state.sources.saving) return
    this.patchSources({ saving: true, error: null })
    const urls = this.state.sources.indexes.map(index => index.url).filter(item => item !== url)
    const answer = await this.callRemote(() => this.marketService().setIndexes(urls))
    if (this.gone()) return
    if (!answer.ok) {
      this.patchSources({ saving: false, error: this.sourceFailure(answer.error) })
      return
    }
    if (this.state.sources.selected === url) this.preferredSource = null
    await this.loadSources()
    if (!this.gone()) this.patchSources({ saving: false })
  }

  addCommunitySource() {
    return this.addSource(DEFAULT_COMMUNITY_INDEX)
  }

  sourceFailure(error) {
    const failure = failureOf(error)
    if (failure.code === 'plugin-market/invalid-index-url') {
      return { kind: failure.details?.reason === 'duplicate' ? 'duplicate' : 'invalid', message: failure.message }
    }
    if (failure.code === 'plugin-market/settings-unavailable') return { kind: 'unavailable', message: failure.message }
    return { kind: 'failed', message: failure.message }
  }

  selectSource(url) {
    if (this.state.sources.status !== 'ready' || this.state.sources.saving || url === this.state.sources.selected) return
    this.preferredSource = url
    persistPrefs(this.preferences, url)
    this.patchSources({ selected: url })
    this.patch({ listing: null, lastReadAt: null })
    void this.loadListing(url, this.query(), true)
  }

  // ---- catalog -----------------------------------------------------------

  query() {
    return {
      text: this.state.queryDraft.trim(),
      category: this.state.category,
      labels: [...this.state.labels],
      sort: this.state.sort,
    }
  }

  setQueryText(text) {
    this.patch({ queryDraft: text })
    if (this.searchTimer !== null) clearTimeout(this.searchTimer)
    this.searchTimer = setTimeout(() => {
      this.searchTimer = null
      this.search({ text })
    }, SEARCH_DELAY_MS)
  }

  search(patch) {
    if (this.searchTimer !== null) {
      clearTimeout(this.searchTimer)
      this.searchTimer = null
    }
    const current = this.query()
    const next = {
      text: patch.text === undefined ? current.text : String(patch.text).trim(),
      category: patch.category === undefined ? current.category : patch.category,
      labels: patch.labels === undefined ? current.labels : patch.labels,
      sort: patch.sort === undefined ? current.sort : patch.sort,
    }
    this.patch({
      queryDraft: patch.text === undefined ? this.state.queryDraft : String(patch.text),
      category: next.category,
      labels: next.labels,
      sort: next.sort,
    })
    const url = this.state.sources.selected
    if (url === null) return
    void this.loadListing(url, next, false)
  }

  clearSearch() {
    if (this.searchTimer !== null) {
      clearTimeout(this.searchTimer)
      this.searchTimer = null
    }
    this.patch({ queryDraft: '' })
    const url = this.state.sources.selected
    if (url === null) return
    void this.loadListing(url, { text: '', category: this.state.category, labels: [...this.state.labels], sort: this.state.sort }, false)
  }

  setCategory(category) {
    this.search({ category })
  }

  toggleLabel(id) {
    const labels = this.state.labels.includes(id)
      ? this.state.labels.filter(item => item !== id)
      : [...this.state.labels, id]
    this.search({ labels })
  }

  setSort(sort) {
    this.search({ sort })
  }

  setFilterText(text) {
    this.patch({ filterText: text })
  }

  clearFilters() {
    this.patch({ queryDraft: '', filterText: '', category: null, labels: [] })
    const url = this.state.sources.selected
    if (url !== null) void this.loadListing(url, { text: '', category: null, labels: [], sort: this.state.sort }, false)
  }

  async loadListing(url, query, refresh) {
    const run = ++this.epochs.listing
    const market = this.marketService()
    if (!market) return
    const previous = this.state.listing?.url === url ? this.state.listing : null
    this.patch({
      listing: {
        url,
        query,
        entries: previous?.entries ?? [],
        total: previous?.total ?? 0,
        nextOffset: previous?.nextOffset ?? null,
        metadata: previous?.metadata ?? null,
        fetchedAt: previous?.fetchedAt ?? null,
        status: previous === null || previous.entries.length === 0 ? 'loading' : 'ready',
        failure: null,
      },
    })
    if (previous !== null && previous.entries.length > 0) this.patchListing({ status: 'loading' })
    const answer = await this.callRemote(() => market.search(url, {
      ...(query.text === '' ? {} : { text: query.text }),
      ...(query.category === null ? {} : { category: query.category }),
      ...(query.labels.length === 0 ? {} : { labels: query.labels }),
      sort: remoteSort(query.sort, query.text),
      offset: 0,
      limit: PAGE_SIZE,
      ...(refresh ? { refresh: true } : {}),
    }))
    if (this.gone() || run !== this.epochs.listing) return
    if (!answer.ok) {
      this.failedListing = () => { void this.loadListing(url, query, refresh) }
      this.patchListing({ status: 'error', failure: failureOf(answer.error) })
      return
    }
    const value = answer.value
    this.failedListing = null
    this.patch({
      lastReadAt: Date.now(),
      listing: {
        url,
        query,
        title: value.title,
        description: value.description,
        entries: value.entries,
        total: value.total,
        nextOffset: value.nextOffset,
        metadata: value.metadata,
        fetchedAt: value.fetchedAt,
        status: 'ready',
        failure: null,
      },
    })
    this.annotateSources(value)
    if (this.pendingSelect !== null) {
      const name = this.pendingSelect
      this.pendingSelect = null
      if (value.entries.some(item => item.name === name)) this.select('market', name)
    }
  }

  async loadMore() {
    const listing = this.state.listing
    if (listing === null || listing.nextOffset === null) return
    const market = this.marketService()
    if (!market) return
    if (listing.status !== 'ready' && listing.status !== 'error') return
    if (listing.failure !== null) return
    const run = this.epochs.listing
    this.patchListing({ status: 'more', failure: null })
    const answer = await this.callRemote(() => market.search(listing.url, {
      ...(listing.query.text === '' ? {} : { text: listing.query.text }),
      ...(listing.query.category === null ? {} : { category: listing.query.category }),
      ...(listing.query.labels.length === 0 ? {} : { labels: listing.query.labels }),
      sort: remoteSort(listing.query.sort, listing.query.text),
      offset: listing.entries.length,
      limit: PAGE_SIZE,
      ...(listing.fetchedAt === null ? {} : { fetchedAt: listing.fetchedAt }),
    }))
    if (this.gone() || run !== this.epochs.listing) return
    if (!answer.ok) {
      this.failedListing = () => {
        this.patchListing({ status: 'ready', failure: null })
        void this.loadMore()
      }
      this.patchListing({ status: 'error', failure: failureOf(answer.error) })
      return
    }
    const value = answer.value
    if (listing.fetchedAt !== null && value.fetchedAt !== listing.fetchedAt) {
      await this.loadListing(listing.url, listing.query, false)
      return
    }
    const seen = new Set(listing.entries.map(item => item.name))
    const appended = value.entries.filter(item => !seen.has(item.name))
    this.patchListing({
      entries: [...listing.entries, ...appended],
      total: value.total,
      nextOffset: value.nextOffset,
      fetchedAt: value.fetchedAt,
      status: 'ready',
      failure: null,
    })
  }

  annotateSources(value) {
    this.patch({
      sources: {
        ...this.state.sources,
        indexes: this.state.sources.indexes.map((index) => {
          if (index.url !== value.url) return index
          return {
            ...index,
            title: value.title,
            ...(value.description === undefined ? {} : { description: value.description }),
          }
        }),
      },
    })
  }

  refreshMarket() {
    const url = this.state.sources.selected
    if (url === null) {
      void this.loadSources()
      return
    }
    void this.loadListing(url, this.query(), true)
  }

  /** The Host committed a new source list; reselect if needed and re-read the index. */
  async sourcesChanged() {
    await this.loadSources()
    if (this.state.sources.selected !== null) this.refreshMarket()
  }

  retryListing() {
    if (this.failedListing !== null) {
      const retry = this.failedListing
      this.failedListing = null
      retry()
      return
    }
    this.refreshMarket()
  }

  // ---- profile -----------------------------------------------------------

  async loadProfile() {
    const run = ++this.epochs.profile
    if (this.state.profile.status === 'idle') this.patchProfile({ status: 'loading', error: null })
    let bundles, plugins
    try {
      const result = await Promise.all([
        this.ctx.remote.pluginManager.listBundles(),
        this.ctx.remote.pluginManager.listPlugins(),
      ])
      bundles = result[0]
      plugins = result[1]
    } catch (error) {
      this.patchProfile({ status: 'error', error: failureOf(error) })
      return
    }
    if (this.gone() || run !== this.epochs.profile) return
    if (!bundles.ok) {
      this.patchProfile({ status: 'error', error: failureOf(bundles.error) })
      return
    }
    if (!plugins.ok) {
      this.patchProfile({ status: 'error', error: failureOf(plugins.error) })
      return
    }
    this.patchProfile({
      status: 'ready',
      bundles: Array.isArray(bundles.value) ? bundles.value : [],
      plugins: Array.isArray(plugins.value) ? plugins.value : [],
      error: null,
    })
    if (this.state.selected !== null && this.state.selected.kind === 'installed') {
      if (this.bundle(this.state.selected.name) === undefined) this.patch({ selected: null, inspectorOpen: false })
    }
  }

  /** Refresh after a Host change, coalescing bursts from one operation. */
  profileChanged() {
    if (this.profileTimer !== null) clearTimeout(this.profileTimer)
    this.profileTimer = setTimeout(() => {
      this.profileTimer = null
      void this.loadProfile()
      this.refreshListingSoon()
    }, 180)
    this.patchUpdates({ status: 'idle', items: {}, error: null })
  }

  refreshListingSoon() {
    if (this.listingTimer !== null) clearTimeout(this.listingTimer)
    this.listingTimer = setTimeout(() => {
      this.listingTimer = null
      const listing = this.state.listing
      if (listing === null) return
      void this.loadListing(listing.url, listing.query, false)
    }, 260)
  }

  async setBundleEnabled(name, enabled) {
    if (this.state.bulk?.kind === 'update' && this.state.bulk.finished !== true) return
    if (this.state.busy[name]) return
    this.patch({ busy: { ...this.state.busy, [name]: 'toggle' } })
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.setBundleEnabled(name, enabled))
    if (this.gone()) return
    const busy = { ...this.state.busy }
    delete busy[name]
    this.patch({ busy })
    this.applyBundleChange(answer, name, enabled ? 'toastEnabled' : 'toastDisabled')
    await this.loadProfile()
    this.refreshListingSoon()
  }

  clearBundleBusy(name) {
    const busy = { ...this.state.busy }
    delete busy[name]
    this.patch({ busy })
  }

  /** Disable then enable one bundle; never itself, and never a read-only bundle. */
  async restartBundle(name) {
    if (this.state.busy[name] || this.state.bulk !== null || this.state.update !== null || this.installActive()) return
    if (name === PLUGIN_ID) {
      this.toast('error', 'toastRestartSelf')
      return
    }
    const bundle = this.bundle(name)
    if (bundle === undefined || bundle.readOnlyReason !== undefined) return
    const manager = this.service('pluginManager')
    if (!manager) {
      this.toast('error', 'toastRestartFailed', { name }, 'pluginManager is not available')
      return
    }
    this.patch({ busy: { ...this.state.busy, [name]: 'restart' } })
    const off = await this.callRemote(() => manager.setBundleEnabled(name, false))
    if (this.gone()) return
    if (!off.ok) {
      this.clearBundleBusy(name)
      this.toast('error', 'toastRestartFailed', { name }, failureOf(off.error).message)
      return
    }
    const offChange = off.value
    if (offChange?.application === 'failed' || offChange?.application === 'cancelled') {
      this.clearBundleBusy(name)
      this.toast('error', 'toastRestartFailed', { name }, offChange?.error?.message)
      return
    }
    if (offChange?.application === 'restart-required' || offChange?.application === 'overridden') {
      // Leave the plugin selected; this profile cannot reload it in place.
      await this.callRemote(() => manager.setBundleEnabled(name, true))
      this.clearBundleBusy(name)
      await this.loadProfile()
      this.toast('info', 'toastRestartNeedsDSH', { name })
      return
    }
    const on = await this.callRemote(() => manager.setBundleEnabled(name, true))
    if (this.gone()) return
    this.clearBundleBusy(name)
    await this.loadProfile()
    this.refreshListingSoon()
    if (!on.ok) {
      this.toast('error', 'toastRestartEnableFailed', { name }, failureOf(on.error).message)
      return
    }
    const onChange = on.value
    if (onChange?.application === 'failed') {
      this.toast('error', 'toastRestartEnableFailed', { name }, onChange?.error?.message)
      return
    }
    if (onChange?.application === 'cancelled') {
      this.toast('info', 'toastToggleCancelled', { name })
      return
    }
    this.toast('success', 'toastRestarted', { name }, undefined, onChange?.application === 'restart-required' ? 'restart' : undefined)
  }

  async setRowEnabled(entryId, enabled) {
    if (this.state.bulk?.kind === 'update' && this.state.bulk.finished !== true) return
    const owner = this.state.profile.bundles.find(bundle => bundle.rows.some(item => item.entryId === entryId))
    const row = owner?.rows.find(item => item.entryId === entryId)
    const name = owner?.meta?.title !== undefined
      ? this.resolveText(owner.meta.title)
      : owner?.name ?? row?.moduleName ?? entryId
    if (this.state.busy[entryId]) return
    this.patch({ busy: { ...this.state.busy, [entryId]: 'toggle' } })
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.setPluginEnabled(entryId, enabled))
    if (this.gone()) return
    const busy = { ...this.state.busy }
    delete busy[entryId]
    this.patch({ busy })
    this.applyBundleChange(answer, name, enabled ? 'toastEnabled' : 'toastDisabled')
    await this.loadProfile()
  }

  applyBundleChange(answer, name, successKey) {
    const failedKey = successKey === 'toastRemoved' ? 'toastRemoveFailed' : 'toastToggleFailed'
    if (!answer.ok) {
      this.toast('error', failedKey, { name }, failureOf(answer.error).message)
      return
    }
    const change = answer.value
    if (change.application === 'failed') {
      this.toast('error', failedKey, { name }, change.error?.message)
      return
    }
    if (change.application === 'overridden') {
      this.toast('info', successKey, { name }, undefined, 'overridden')
      return
    }
    if (change.application === 'restart-required') {
      this.toast('info', successKey, { name }, undefined, 'restart')
      return
    }
    if (change.application === 'cancelled') {
      this.toast('info', successKey === 'toastRemoved' ? 'toastRemoveCancelled' : 'toastToggleCancelled', { name })
      return
    }
    this.toast('success', successKey, { name })
  }

  async removeBundle(name) {
    if (this.state.busy[name]) return
    this.patch({ busy: { ...this.state.busy, [name]: 'remove' } })
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.removeBundle(name))
    if (this.gone()) return
    const busy = { ...this.state.busy }
    delete busy[name]
    this.patch({ busy })
    if (!answer.ok) {
      this.toast('error', 'toastRemoveFailed', { name }, failureOf(answer.error).message)
      return
    }
    const change = answer.value
    this.applyBundleChange(answer, name, 'toastRemoved')
    if (change.application !== 'failed' && change.application !== 'cancelled') {
      if (this.state.selected?.kind === 'installed' && this.state.selected.name === name) {
        this.patch({ selected: null, inspectorOpen: false })
      }
    }
    await this.loadProfile()
    this.refreshListingSoon()
  }

  // ---- detail documents --------------------------------------------------

  async ensureDetail(kind, name, language) {
    if (kind === 'market' && !this.hasMarket()) return
    const entry = kind === 'market' ? this.entry(name) : undefined
    const bundle = kind === 'installed' ? this.bundle(name) : undefined
    if (kind === 'market' && entry === undefined) return
    if (kind === 'installed' && bundle === undefined) return
    const version = kind === 'market' ? entry.defaultVersion ?? entry.versions[0]?.version ?? '' : bundle.version ?? ''
    if (kind === 'market' && version === '') return
    const key = detailKey(kind, name, version, language)
    const existing = this.state.details[key]
    if (existing !== undefined && existing.status !== 'error') return
    if (existing?.status === 'error' && existing.retried === true) return
    const seq = (this.detailSeq.get(key) ?? 0) + 1
    this.detailSeq.set(key, seq)
    this.patch({ details: { ...this.state.details, [key]: { status: 'loading' } } })
    const answer = kind === 'market'
      ? await this.callRemote(() => this.marketService().readEntryDetail(this.state.listing.url, name, version, language, undefined))
      : await this.callRemote(() => this.ctx.remote.pluginManager.readBundleDetail(name, language, undefined))
    if (this.gone() || this.detailSeq.get(key) !== seq) return
    let next
    if (!answer.ok) {
      next = { status: 'error', failure: failureOf(answer.error), retried: true }
    } else if (answer.value.status === 'none') {
      next = { status: 'empty' }
    } else {
      next = {
        status: 'ready',
        markdown: answer.value.markdown,
        origin: answer.value.origin,
        document: answer.value.document,
        path: answer.value.path,
        name,
        version,
      }
    }
    const details = { ...this.state.details, [key]: next }
    const keys = Object.keys(details)
    if (keys.length > DETAIL_CACHE_LIMIT) {
      for (const stale of keys.slice(0, keys.length - DETAIL_CACHE_LIMIT)) delete details[stale]
    }
    this.patch({ details })
  }

  retryDetail(kind, name, language) {
    const entry = kind === 'market' ? this.entry(name) : undefined
    const bundle = kind === 'installed' ? this.bundle(name) : undefined
    const version = kind === 'market' ? entry?.defaultVersion ?? entry?.versions[0]?.version ?? '' : bundle?.version ?? ''
    const key = detailKey(kind, name, version, language)
    const details = { ...this.state.details }
    delete details[key]
    this.patch({ details })
    void this.ensureDetail(kind, name, language)
  }

  // ---- selection / navigation -------------------------------------------

  /** True while an install RPC is in flight and owns the console. */
  installActive() {
    const phase = this.state.install?.phase
    return phase === 'starting' || phase === 'running' || phase === 'applying' || phase === 'cancelling' || phase === 'inspecting'
  }

  /** True while an update RPC is in flight and owns the console. */
  updateActive() {
    const phase = this.state.update?.phase
    return phase === 'checking' || phase === 'removing' || phase === 'installing'
  }

  select(kind, name) {
    // The console owns the inspector while a Host operation is running. Do not
    // replace it, or its request-id-filtered events would be dropped.
    if (this.installActive() || this.updateActive()) {
      this.patch({ installOpen: this.state.install !== null, inspectorOpen: true })
      return
    }
    this.patch({ selected: { kind, name }, inspectorOpen: true, paletteOpen: false, install: null, installOpen: false, update: null })
    if (kind === 'market') this.touchRecent(name)
  }

  closeInspector() {
    const active = this.installActive() || this.updateActive()
    this.patch({
      inspectorOpen: false,
      ...(active ? { installOpen: false } : { install: null, installOpen: false, update: null }),
    })
  }

  openPalette() {
    this.patch({ paletteOpen: true })
  }

  closePalette() {
    this.patch({ paletteOpen: false })
  }

  openSources() {
    this.patch({ sourcesOpen: true })
  }

  closeSources() {
    this.patch({ sourcesOpen: false })
  }

  toggleRail(open) {
    this.patch({ railOpen: open === undefined ? !this.state.railOpen : open })
  }

  setLens(lens) {
    if (this.state.lens === lens) return
    // A lens change never leaves the inspector pointing at an entity from the
    // previous list. A running Host operation keeps its console.
    const active = this.installActive() || this.updateActive()
    this.patch({
      lens,
      paletteOpen: false,
      railOpen: false,
      selected: active ? this.state.selected : null,
      inspectorOpen: active,
      ...(active ? {} : { install: null, installOpen: false, update: null }),
    })
    if (lens === 'installed' && this.state.profile.status === 'idle') void this.loadProfile()
    if (lens === 'updates') {
      if (this.state.updates.status === 'idle') void this.checkUpdates()
    }
    if (lens === 'discover' && this.state.sources.status === 'idle') void this.loadSources()
  }

  // ---- preferences -------------------------------------------------------

  touchRecent(name) {
    const recent = [name, ...this.preferences.recent.filter(item => item !== name)].slice(0, 8)
    this.preferences = { ...this.preferences, recent }
    this.patch({ preferences: { ...this.preferences } })
    persistPrefs(this.preferences, this.state.sources.selected)
  }

  toggleFavorite(name) {
    const favorites = this.preferences.favorites.includes(name)
      ? this.preferences.favorites.filter(item => item !== name)
      : [...this.preferences.favorites, name]
    this.preferences = { ...this.preferences, favorites }
    this.patch({ preferences: { ...this.preferences } })
    persistPrefs(this.preferences, this.state.sources.selected)
  }

  isFavorite(name) {
    return this.preferences.favorites.includes(name)
  }

  openFavorite(name) {
    if (this.entry(name) !== undefined) {
      this.select('market', name)
      return
    }
    if (this.bundle(name) !== undefined) {
      this.select('installed', name)
      return
    }
    this.pendingSelect = name
    this.patch({ lens: 'discover' })
    this.search({ text: name })
    if (this.state.listing !== null) {
      const found = this.state.listing.entries.some(item => item.name === name)
      if (found) {
        this.pendingSelect = null
        this.select('market', name)
      }
    }
  }

  /** Open the same bundle in the host Plugins page when that page offers navigation. */
  openInPlugins(name) {
    try {
      const navigation = this.ctx.get?.('pluginNavigation')
      if (typeof navigation?.openBundle === 'function') {
        navigation.openBundle(name)
        return
      }
    } catch {
      // Fall through to the public layout action.
    }
    try {
      this.ctx.layout.selectPanel('plugins')
    } catch {
      // A profile without the Plugins panel has nowhere to navigate.
    }
  }

  // ---- updates -----------------------------------------------------------

  updateTargets() {
    return this.state.profile.bundles.filter(bundle => bundle.installed && bundle.update === 'registry' && bundle.version !== undefined)
  }

  async checkUpdates() {
    if (this.state.updates.status === 'loading') return
    this.patchUpdates({ status: 'loading', error: null })
    if (this.state.profile.status !== 'ready') {
      await this.loadProfile()
      if (this.gone()) return
      if (this.state.profile.status !== 'ready') {
        this.patchUpdates({ status: 'error', error: this.state.profile.error, checkedAt: Date.now() })
        return
      }
    }
    const targets = this.updateTargets()
    if (targets.length === 0) {
      this.patchUpdates({ status: 'ready', items: {}, error: null, checkedAt: Date.now(), checkedCount: 0 })
      return
    }
    const run = ++this.epochs.updates
    this.patchUpdates({ status: 'loading', error: null })
    const items = {}
    let index = 0
    const worker = async () => {
      while (index < targets.length) {
        const target = targets[index++]
        const answer = await this.callRemote(() => this.ctx.remote.pluginManager.listVersions(target.name, undefined, undefined))
        if (this.gone() || run !== this.epochs.updates) return
        if (!answer.ok) {
          items[target.name] = { status: 'error', failure: failureOf(answer.error) }
          continue
        }
        const value = answer.value
        if (value.status === 'refused') {
          items[target.name] = { status: 'error', failure: { code: value.problem, message: value.reason } }
          continue
        }
        const versions = Array.isArray(value.versions) ? value.versions : []
        const compatible = versions.filter(version => version.incompatible === undefined)
        if (compatible.length === 0) {
          items[target.name] = { status: 'none', installed: value.installed, versions }
          continue
        }
        const candidate = compatible.find(version => !version.prerelease) ?? compatible[0]
        items[target.name] = {
          status: 'listed',
          installed: value.installed,
          versions,
          candidate,
          checkedAt: Date.now(),
        }
      }
    }
    await Promise.all([worker(), worker(), worker()])
    if (this.gone() || run !== this.epochs.updates) return
    this.patchUpdates({ status: 'ready', items, error: null, checkedAt: Date.now(), checkedCount: targets.length })
  }

  updateCount() {
    return Object.values(this.state.updates.items).filter(item => item.status === 'listed').length
  }

  /** The updateable bundles a batch may touch; Atlas itself is excluded. */
  batchUpdateTargets() {
    return this.state.profile.bundles
      .filter(bundle => bundle.installed && bundle.name !== PLUGIN_ID)
      .map(bundle => ({ name: bundle.name, version: this.state.updates.items[bundle.name]?.candidate?.version, item: this.state.updates.items[bundle.name] }))
      .filter(target => target.item?.status === 'listed' && target.version !== undefined)
      .map(target => ({ name: target.name, version: target.version }))
  }

  stopBulk() {
    if (this.state.bulk?.kind === 'update' && this.state.bulk.finished !== true) {
      this.patch({ bulk: { ...this.state.bulk, stopped: true } })
    }
  }

  dismissBulk() {
    if (this.state.bulk?.kind === 'update' && this.state.bulk.finished === true) {
      this.patch({ bulk: null })
    }
  }

  /** Update every listed registry bundle, one at a time, with a durable summary. */
  async updateAll() {
    if (this.state.bulk !== null || this.state.update !== null || this.installActive()) return
    const targets = this.batchUpdateTargets()
    if (targets.length === 0) return
    const total = targets.length
    this.patch({
      bulk: {
        kind: 'update',
        total,
        done: 0,
        failed: 0,
        current: null,
        currentRequestId: null,
        step: 'check',
        stopped: false,
        finished: false,
        failures: [],
      },
    })
    let done = 0
    let failed = 0
    const failures = []
    for (const target of targets) {
      const state = this.state.bulk
      if (state === null || state.kind !== 'update' || state.stopped === true) break
      this.patch({ bulk: { ...state, current: target.name, step: 'check', currentRequestId: null } })
      const id = requestId()
      this.patch({ bulk: { ...this.state.bulk, currentRequestId: id } })
      const answer = await this.callRemote(() => this.ctx.remote.pluginManager.updateBundle(target.name, target.version, { requestId: id }))
      if (this.gone()) return
      const result = answer.ok ? answer.value?.result : undefined
      const success = answer.ok && result !== undefined && result.application !== 'failed' && result.application !== 'cancelled'
      if (success) {
        done += 1
        const items = { ...this.state.updates.items }
        delete items[target.name]
        this.patchUpdates({ items })
      } else {
        failed += 1
        failures.push({
          name: target.name,
          message: answer.ok ? result?.error?.message ?? 'update failed' : failureOf(answer.error).message,
        })
      }
      if (this.state.bulk === null) return
      this.patch({ bulk: { ...this.state.bulk, done, failed, current: null, currentRequestId: null, step: null, failures } })
    }
    if (this.state.bulk === null) return
    const stopped = this.state.bulk.stopped === true
    this.patch({ bulk: { ...this.state.bulk, done, failed, current: null, currentRequestId: null, step: null, stopped, finished: true, failures } })
    await this.loadProfile()
    this.refreshListingSoon()
    if (failed > 0) this.toast('error', 'toastBulkUpdateFailed', { done, failed }, failures[0]?.message)
    else this.toast('success', 'toastBulkUpdated', { count: done })
  }

  beginUpdate(name, version) {
    if (this.state.bulk !== null) return
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true })
      return
    }
    if (this.updateActive()) return
    const bundle = this.bundle(name)
    if (bundle === undefined) return
    this.patch({
      update: {
        name,
        from: bundle.version ?? '',
        to: version,
        phase: 'confirm',
        requestId: null,
        result: null,
        restore: null,
        failure: null,
        cancelled: false,
        step: 'check',
      },
      install: null,
      installOpen: false,
      inspectorOpen: true,
    })
  }

  cancelUpdate() {
    if (this.state.update?.phase === 'confirm') this.patch({ update: null })
  }

  closeUpdate() {
    if (this.updateActive()) return
    this.patch({ update: null })
  }

  async confirmUpdate() {
    const update = this.state.update
    if (update === null || update.phase !== 'confirm') return
    const id = requestId()
    this.patch({ update: { ...update, phase: 'checking', requestId: id, step: 'check' } })
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.updateBundle(update.name, update.to, { requestId: id }))
    if (this.gone()) return
    if (!answer.ok) {
      this.patchUpdate({ phase: 'failed', failure: failureOf(answer.error) })
      if (!(this.panelActive && this.state.inspectorOpen)) {
        this.toast('error', 'toastUpdateFailed', { name: update.name }, failureOf(answer.error).message, undefined, 'update')
      }
      return
    }
    const value = answer.value
    const result = value.result
    const failed = result.application === 'failed'
    const cancelled = result.application === 'cancelled'
    this.patchUpdate({
      phase: failed || cancelled ? 'failed' : 'done',
      step: value.step,
      result,
      restore: value.restore ?? null,
      failure: failed ? failureOf(result.error) : null,
      cancelled,
    })
    if (!(this.panelActive && this.state.inspectorOpen)) {
      if (cancelled) {
        this.toast('info', 'toastUpdateCancelled', { name: update.name }, undefined, undefined, 'update')
      } else if (failed) {
        this.toast('error', 'toastUpdateFailed', { name: update.name }, result.error?.message, undefined, 'update')
      } else if (result.application === 'restart-required') {
        this.toast('info', 'toastUpdated', { name: update.name }, undefined, 'restart', 'update')
      } else {
        this.toast('success', 'toastUpdated', { name: update.name }, undefined, undefined, 'update')
      }
    }
    await this.loadProfile()
    this.refreshListingSoon()
    const items = { ...this.state.updates.items }
    delete items[update.name]
    this.patchUpdates({ items })
  }

  onUpdateState(progress) {
    const bulk = this.state.bulk
    if (bulk?.kind === 'update' && bulk.currentRequestId !== null && progress?.requestId === bulk.currentRequestId) {
      if (bulk.finished === true) return
      const step = progress.step === 'checking'
        ? 'check'
        : progress.step === 'removing'
          ? 'remove'
          : progress.step === 'installing' || progress.step === 'restoring'
            ? 'install'
            : bulk.step
      if (bulk.step !== step) this.patch({ bulk: { ...bulk, step } })
      return
    }
    const update = this.state.update
    if (update === null || update.requestId === null || progress?.requestId !== update.requestId) return
    // A settled console never regresses: progress and the RPC answer travel on
    // separate transports and may cross.
    if (!['checking', 'removing', 'installing'].includes(update.phase)) return
    const step = progress.step === 'checking'
      ? 'check'
      : progress.step === 'removing'
        ? 'remove'
        : progress.step === 'installing' || progress.step === 'restoring'
          ? 'install'
          : update.step
    const phase = step === 'check' ? 'checking' : step === 'remove' ? 'removing' : 'installing'
    if (update.step === step && update.phase === phase) return
    this.patchUpdate({ step, phase })
  }

  // ---- installs ----------------------------------------------------------

  beginInstall(name) {
    if (this.state.bulk !== null) return
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true })
      return
    }
    if (this.updateActive()) return
    const entry = this.entry(name)
    if (entry === undefined) return
    const version = entry.defaultVersion ?? entry.versions[0]?.version
    if (version === undefined) return
    this.openInstallMarket(entry, version)
  }

  openInstallMarket(entry, version) {
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true })
      return
    }
    if (this.updateActive()) return
    const detail = entry.versions.find(item => item.version === version) ?? entry.versions[0]
    if (detail === undefined) return
    const compatible = detail.compatibility?.compatible === true || detail.compatibility?.exempted === true
    if (!compatible) return
    this.patch({
      paletteOpen: false,
      inspectorOpen: true,
      installOpen: true,
      update: null,
      install: {
        kind: 'market',
        phase: 'confirm',
        requestId: null,
        subject: {
          kind: 'market',
          name: entry.name,
          title: entry.title,
          version: version,
          spec: detail.install.spec,
          registry: detail.install.registry,
          npm: detail.source.type === 'npm',
          icon: entry.icon,
          description: entry.description,
          author: entry.author,
          compatibility: detail.compatibility,
          enable: true,
        },
        inspection: null,
        specDraft: '',
        error: null,
        result: null,
        logs: '',
        logOpen: false,
        progress: null,
        pendingBuilds: [],
        approvedBuilds: [],
      },
    })
  }

  beginManualInstall() {
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true })
      return
    }
    if (this.updateActive()) return
    this.patch({
      paletteOpen: false,
      inspectorOpen: true,
      installOpen: true,
      update: null,
      install: {
        kind: 'manual',
        phase: 'input',
        requestId: null,
        subject: null,
        inspection: null,
        specDraft: '',
        error: null,
        result: null,
        logs: '',
        logOpen: false,
        progress: null,
        pendingBuilds: [],
        approvedBuilds: [],
      },
    })
  }

  setInstallSpec(spec) {
    if (this.state.install === null) return
    this.patchInstall({ specDraft: spec, error: null })
  }

  setInstallEnabled(enabled) {
    const install = this.state.install
    if (install?.subject === null || install?.subject === undefined) return
    this.patchInstall({ subject: { ...install.subject, enable: enabled } })
  }

  async inspectManual() {
    const install = this.state.install
    if (install === null || install.phase === 'inspecting') return
    const spec = String(install.specDraft ?? '').trim()
    if (spec === '') return
    this.patchInstall({ phase: 'inspecting', error: null })
    const request = this.state.install
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.inspect(spec, undefined, undefined))
    if (this.gone() || this.state.install !== request) return
    if (!answer.ok) {
      this.patchInstall({ phase: 'input', error: { kind: 'failed', message: failureOf(answer.error).message } })
      return
    }
    const value = answer.value
    if (value.status === 'refused') {
      this.patchInstall({
        phase: 'input',
        error: { kind: 'refused', problem: value.problem, message: value.reason },
      })
      return
    }
    this.patchInstall({
      phase: 'confirm',
      inspection: value,
      subject: {
        kind: 'manual',
        name: value.name ?? spec,
        title: value.name ?? spec,
        version: value.version ?? '',
        spec,
        registry: value.registry,
        npm: value.kind === 'registry',
        icon: undefined,
        description: value.description,
        author: undefined,
        compatibility: { compatible: true },
        enable: true,
        bundle: value.bundle,
      },
      error: null,
    })
  }

  setInstallLogOpen(open) {
    if (this.state.install === null) return
    this.patchInstall({ logOpen: open })
  }

  async confirmInstall() {
    const install = this.state.install
    if (install === null || install.subject === null) return
    if (install.phase === 'starting' || install.phase === 'running' || install.phase === 'applying' || install.phase === 'cancelling') return
    const subject = install.subject
    const approved = install.approvedBuilds ?? []
    this.flushLogBuffer()
    this.logBuffer = ''
    const id = requestId()
    this.installSeq += 1
    const seq = this.installSeq
    this.patchInstall({
      phase: 'starting',
      requestId: id,
      error: null,
      result: null,
      logs: '',
      logOpen: false,
      progress: null,
      pendingBuilds: [],
    })
    const options = {
      enabled: subject.enable !== false,
      requestId: id,
      ...(subject.registry === undefined || subject.registry === null ? {} : { registry: subject.registry }),
      ...(subject.kind === 'market' && subject.name !== undefined && subject.version !== undefined
        ? { expected: { name: subject.name, version: subject.version } }
        : {}),
      ...(approved.length === 0 ? {} : { approvedBuilds: approved }),
    }
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.installBundle(subject.spec, options))
    if (this.gone() || this.installSeq !== seq) return
    if (!answer.ok) {
      const failure = failureOf(answer.error)
      this.patchInstall({ phase: 'failed', error: failure })
      if (!(this.panelActive && this.state.installOpen)) this.toast('error', 'toastFailed', { name: this.subjectName(subject) }, failure.message, undefined, 'install')
      return
    }
    this.settleInstall(answer.value)
  }

  subjectName(subject) {
    if (subject === null || subject === undefined) return ''
    if (subject.title !== undefined && subject.title !== null) return this.resolveText(subject.title)
    return subject.name ?? ''
  }

  settleInstall(result) {
    this.flushLogBuffer()
    const install = this.state.install
    if (install === null) return
    const subject = install.subject
    const name = this.subjectName(subject)
    const pending = Array.isArray(result.pendingBuilds) ? result.pendingBuilds : []
    if (result.application === 'failed') {
      this.patchInstall({
        phase: 'failed',
        result,
        error: failureOf(result.error),
        pendingBuilds: pending,
      })
      if (!(this.panelActive && this.state.installOpen)) this.toast('error', 'toastFailed', { name }, result.error?.message, undefined, 'install')
      return
    }
    if (result.application === 'cancelled') {
      this.patchInstall({ phase: 'cancelled', result })
      return
    }
    this.patchInstall({ phase: 'done', result, error: null, pendingBuilds: [] })
    if (!(this.panelActive && this.state.installOpen)) {
      if (result.application === 'restart-required') {
        this.toast('info', 'toastInstalled', { name }, undefined, 'restart', 'install')
      } else if (result.application === 'overridden') {
        this.toast('info', 'toastInstalled', { name }, undefined, 'overridden', 'install')
      } else {
        this.toast('success', 'toastInstalled', { name }, undefined, undefined, 'install')
      }
    }
    void this.loadProfile()
    this.refreshListingSoon()
  }

  approveBuilds() {
    const install = this.state.install
    if (install === null || install.pendingBuilds.length === 0) return
    this.patchInstall({ approvedBuilds: [...install.pendingBuilds], pendingBuilds: [] })
    void this.confirmInstall()
  }

  async cancelInstall() {
    const install = this.state.install
    if (install === null || install.requestId === null) return
    if (install.phase === 'starting' || install.phase === 'running' || install.phase === 'applying' || install.phase === 'cancelling') {
      this.patchInstall({ phase: 'cancelling' })
      const answer = await this.callRemote(() => this.ctx.remote.pluginManager.cancelInstall(install.requestId))
      const current = this.state.install
      if (this.gone() || current?.requestId !== install.requestId || !['cancelling', 'starting', 'running', 'applying'].includes(current.phase)) return
      if (!answer.ok) {
        this.patchInstall({ phase: 'unknown', error: failureOf(answer.error) })
        return
      }
      if (answer.value.status === 'cancelled') {
        this.patchInstall({ phase: 'cancelled' })
      } else if (answer.value.status === 'too-late') {
        this.patchInstall({ phase: 'applying' })
      } else {
        this.patchInstall({ phase: 'unknown' })
      }
      return
    }
    this.patch({ install: null, installOpen: false })
  }

  closeInstall() {
    const install = this.state.install
    if (install === null) return
    if (install.phase === 'starting' || install.phase === 'running' || install.phase === 'applying' || install.phase === 'cancelling') {
      this.patch({ installOpen: false })
      return
    }
    this.patch({ install: null, installOpen: false })
  }

  openInstall() {
    if (this.state.install !== null) this.patch({ installOpen: true })
  }

  onInstallState(progress) {
    const install = this.state.install
    if (install === null || progress?.requestId !== install.requestId) return
    if (!['starting', 'running', 'applying', 'cancelling'].includes(install.phase)) return
    const phase = install.phase
    this.patchInstall({ progress })
    if (progress.phase === 'cancelling' && phase !== 'cancelling') this.patchInstall({ phase: 'cancelling' })
    if (progress.phase === 'applying' && (phase === 'starting' || phase === 'running')) this.patchInstall({ phase: 'applying' })
    if (progress.phase === 'installing' && phase === 'starting') this.patchInstall({ phase: 'running' })
  }

  onInstallLog(chunk) {
    const install = this.state.install
    if (install === null || chunk?.requestId !== install.requestId) return
    this.logBuffer += chunk.text ?? ''
    if (this.logBuffer.length > LOG_LIMIT * 2) this.logBuffer = this.logBuffer.slice(-LOG_LIMIT)
    if (this.logTimer !== null) return
    this.logTimer = setTimeout(() => {
      this.logTimer = null
      this.flushLogBuffer()
    }, 90)
  }

  /** Coalesce pnpm output so one install does not repaint the panel per chunk. */
  flushLogBuffer() {
    if (this.logTimer !== null) {
      clearTimeout(this.logTimer)
      this.logTimer = null
    }
    if (this.logBuffer === '') return
    const buffered = this.logBuffer
    this.logBuffer = ''
    this.failedListing = null
    this.pendingSelect = null
    const install = this.state.install
    if (install === null) return
    const next = `${install.logs}${buffered}`
    this.patchInstall({ logs: next.length > LOG_LIMIT ? next.slice(next.length - LOG_LIMIT) : next })
  }

  // ---- toast -------------------------------------------------------------

  toast(tone, textKey, params, detail, hint, source) {
    this.patch({
      toast: {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        tone,
        textKey,
        params: params ?? {},
        detail: detail ?? null,
        hint: hint ?? null,
        source: source ?? 'profile',
      },
    })
  }

  dismissToast() {
    this.patch({ toast: null })
  }

  openToast() {
    const toast = this.state.toast
    this.patch({ toast: null })
    this.ctx.layout.selectPanel(PANEL_ID)
    if (toast?.hint === 'updates') this.setLens('updates')
    if (this.state.install !== null) this.patch({ installOpen: true })
  }

  // ---- connection reset --------------------------------------------------

  reset() {
    this.epochs.sources += 1
    this.epochs.listing += 1
    this.epochs.profile += 1
    this.epochs.updates += 1
    if (this.searchTimer !== null) { clearTimeout(this.searchTimer); this.searchTimer = null }
    if (this.profileTimer !== null) { clearTimeout(this.profileTimer); this.profileTimer = null }
    if (this.listingTimer !== null) { clearTimeout(this.listingTimer); this.listingTimer = null }
    if (this.logTimer !== null) { clearTimeout(this.logTimer); this.logTimer = null }
    this.logBuffer = ''
    this.failedListing = null
    this.pendingSelect = null
    const install = this.state.install
    const keepInstall = install !== null && !['done', 'failed', 'cancelled'].includes(install.phase)
    const recoverId = keepInstall ? install.requestId : null
    this.booted = false
    this.bootPromise = null
    this.state = {
      ...INITIAL,
      preferences: { ...this.preferences },
      install: keepInstall ? { ...install, phase: 'unknown' } : null,
      installOpen: keepInstall ? this.state.installOpen : false,
      lens: this.state.lens,
      toast: this.state.toast,
    }
    this.emit()
    this.boot()
    if (recoverId !== null) void this.recoverInstall(recoverId)
  }

  /** After a reconnect, ask the Host whether a pending install still owns a request. */
  async recoverInstall(id) {
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.waitForInstall(id))
    if (this.gone() || this.state.install?.requestId !== id) return
    if (!answer.ok) {
      this.patchInstall({ phase: 'unknown', error: failureOf(answer.error) })
      return
    }
    if (answer.value !== null) this.settleInstall(answer.value)
  }
}
