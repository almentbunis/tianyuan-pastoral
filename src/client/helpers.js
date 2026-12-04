/** Display helpers shared by the Atlas views. Keep them pure and locale-aware. */

export function entryTitle(entry, resolveText) {
  if (entry === undefined) return ''
  return entry.title === undefined ? entry.name : resolveText(entry.title)
}

export function entryDescription(entry, resolveText) {
  if (entry === undefined || entry.description === undefined) return ''
  return resolveText(entry.description)
}

export function bundleTitle(bundle, resolveText) {
  if (bundle === undefined) return ''
  return bundle.meta?.title === undefined ? bundle.name : resolveText(bundle.meta.title)
}

export function bundleDescription(bundle, resolveText) {
  if (bundle === undefined) return ''
  if (bundle.meta?.description !== undefined) return resolveText(bundle.meta.description)
  return bundle.description ?? ''
}

export function isListableBundle(bundle) {
  if (bundle === undefined || bundle === null) return false
  if (bundle.installed || bundle.removable || bundle.optional === true) return true
  return bundle.enabled && bundle.availability === 'profile'
}

export function bundleStatus(bundle) {
  if (bundle.error !== undefined) return 'error'
  if (bundle.installed && bundle.enabled) return 'active'
  if (bundle.installed) return 'inactive'
  if (bundle.availability === 'installation') return 'available'
  return bundle.enabled ? 'active' : 'inactive'
}

export function statusLabelKey(status) {
  switch (status) {
    case 'active': return 'active'
    case 'available': return 'available'
    case 'error': return 'failed'
    default: return 'inactive'
  }
}

export function rowPhaseKey(phase) {
  switch (phase) {
    case 'active': return 'rowPhaseActive'
    case 'failed': return 'rowPhaseFailed'
    case 'pending': return 'rowPhasePending'
    case 'loading': return 'rowPhaseLoading'
    case 'unloading': return 'rowPhaseUnloading'
    default: return 'rowPhaseIdle'
  }
}

export function presentedVersion(entry) {
  if (entry === undefined) return undefined
  const version = entry.defaultVersion ?? entry.versions[0]?.version
  return entry.versions.find(item => item.version === version) ?? entry.versions[0]
}

export function versionCompatible(version) {
  return version?.compatibility?.compatible === true || version?.compatibility?.exempted === true
}

export function updateCandidate(entry) {
  if (entry === undefined) return undefined
  const compatible = entry.versions.filter(version => version.update === true && versionCompatible(version))
  const presented = presentedVersion(entry)
  if (presented !== undefined && compatible.some(version => version.version === presented.version)) {
    return compatible.find(version => version.version === presented.version)
  }
  return compatible.find(version => !version.prerelease) ?? compatible[0]
}

export function isPrerelease(version) {
  return typeof version === 'string' && version.split('+')[0]?.includes('-') === true
}

export function formatDate(timestampSeconds, language, style = 'medium') {
  if (typeof timestampSeconds !== 'number' || !Number.isFinite(timestampSeconds)) return ''
  try {
    return new Intl.DateTimeFormat(language, { dateStyle: style }).format(new Date(timestampSeconds * 1000))
  } catch {
    return ''
  }
}

export function formatIsoDate(value, language, style = 'medium') {
  if (typeof value !== 'string' || value === '') return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  try {
    return new Intl.DateTimeFormat(language, { dateStyle: style }).format(date)
  } catch {
    return value
  }
}

export function formatRelative(timestamp, language) {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return ''
  const diff = timestamp - Date.now()
  const absolute = Math.abs(diff)
  const units = [
    ['year', 365 * 24 * 60 * 60 * 1000],
    ['month', 30 * 24 * 60 * 60 * 1000],
    ['day', 24 * 60 * 60 * 1000],
    ['hour', 60 * 60 * 1000],
    ['minute', 60 * 1000],
    ['second', 1000],
  ]
  try {
    const formatter = new Intl.RelativeTimeFormat(language, { numeric: 'auto' })
    for (const [unit, size] of units) {
      if (absolute >= size || unit === 'second') {
        return formatter.format(Math.round(diff / size), unit)
      }
    }
  } catch {
    // Fall through.
  }
  return ''
}

export function fuzzyScore(query, text) {
  const needle = String(query ?? '').trim().toLowerCase()
  const haystack = String(text ?? '').toLowerCase()
  if (needle === '') return 0
  if (haystack === '') return -1
  if (haystack === needle) return 400
  if (haystack.startsWith(needle)) return 300 - Math.min(40, haystack.length - needle.length)
  const at = haystack.indexOf(needle)
  if (at >= 0) return 220 - Math.min(80, at)
  let cursor = 0
  let score = 0
  let streak = 0
  for (const char of needle) {
    if (char === ' ') {
      streak = 0
      continue
    }
    const found = haystack.indexOf(char, cursor)
    if (found < 0) return -1
    streak = found === cursor ? streak + 1 : 0
    score += 8 + streak * 3 - Math.min(6, found - cursor)
    cursor = found + 1
  }
  return Math.max(1, score)
}

export function indexLabel(index, resolveText) {
  if (index === undefined || index === null) return ''
  if (index.title !== undefined) return resolveText(index.title)
  try {
    return new URL(index.url).hostname
  } catch {
    return index.url ?? ''
  }
}

export function entryHaystack(entry, resolveText) {  const keywords = entry.metadata?.keywords ?? []
  return [
    entry.name,
    entry.title === undefined ? '' : resolveText(entry.title),
    entry.description === undefined ? '' : resolveText(entry.description),
    entry.author ?? '',
    ...keywords,
  ].join(' ')
}

export function bundleHaystack(bundle, resolveText) {
  return [
    bundle.name,
    bundle.meta?.title === undefined ? '' : resolveText(bundle.meta.title),
    bundle.meta?.description === undefined ? '' : resolveText(bundle.meta.description),
    bundle.description ?? '',
    ...(bundle.rows ?? []).map(row => row.moduleName),
  ].join(' ')
}

export function initials(title) {
  const text = String(title ?? '').trim()
  if (text === '') return '·'
  const words = text.split(/[\s._/-]+/u).filter(Boolean)
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase()
  return text.slice(0, 2).toUpperCase()
}

export function truncate(text, max) {
  const value = String(text ?? '')
  if (value.length <= max) return value
  return `${value.slice(0, Math.max(0, max - 1)).trimEnd()}…`
}

export function errorKey(failure) {
  switch (failure?.code) {
    case 'plugin-market/invalid-index': return 'errorInvalidIndex'
    case 'plugin-market/fetch-failed': return 'errorFetchFailed'
    case 'plugin-market/invalid-query': return 'errorInvalidQuery'
    case 'plugin-market/settings-unavailable': return 'errorSettingsUnavailable'
    default: return 'errorUnknown'
  }
}

export function detailErrorKey(failure) {
  switch (failure?.code) {
    case 'plugin-market/detail-unavailable': {
      const reason = failure?.details?.reason
      if (reason === 'too-large') return 'detailTooLarge'
      if (reason === 'network') return 'detailNetwork'
      if (reason === 'denied') return 'detailDenied'
      if (reason === 'git-unavailable') return 'detailGitUnavailable'
      if (reason === 'invalid') return 'detailInvalid'
      return 'detailFailed'
    }
    case 'plugin-manager/detail-unavailable': return 'detailFailed'
    default: return 'detailFailed'
  }
}

export function installFailureText(install) {
  if (install?.error === undefined || install?.error === null) return ''
  return install.error.message ?? ''
}

/** The key-hint glyph for the active platform. */
export function modifierKey(t) {
  try {
    const platform = typeof navigator === 'undefined' ? '' : navigator.platform ?? ''
    return /mac|iphone|ipad|ipod/iu.test(platform) ? t('kbdMod') : t('kbdCtrl')
  } catch {
    return t('kbdMod')
  }
}

/** Only render links whose URL is safe to open. */
export function safeExternalUrl(value) {
  if (typeof value !== 'string') return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined
  } catch {
    return undefined
  }
}

export function countLabel(count, t, key, params) {
  return t(key, { count: String(count), ...params })
}

/** The actionable issues of one bundle, in severity order. */
export function bundleHealth(bundle, update, plugins = []) {
  const issues = []
  if (bundle.error !== undefined) {
    issues.push({ kind: 'error', detail: bundle.error.diagnostic ?? bundle.error.code })
  }
  if (bundle.installed && bundle.availability === 'missing') {
    issues.push({ kind: 'missing' })
  }
  if (bundle.installed && !bundle.enabled && !bundle.official && bundle.readOnlyReason === undefined) {
    issues.push({ kind: 'disabled' })
  }
  if (update?.status === 'listed') {
    issues.push({ kind: 'update', candidate: update.candidate })
  }
  if (update?.status === 'error') {
    issues.push({ kind: 'update-error', detail: update.failure?.message })
  }
  for (const row of bundle.rows ?? []) {
    if (row.entryId === undefined) continue
    const info = plugins.find(entry => entry.entryId === row.entryId)
    const failed = info?.fiberPhase === 'failed' || info?.diagnostic !== undefined
    if (failed !== true) continue
    issues.push({
      kind: 'row-failed',
      rowId: row.rowId,
      entryId: row.entryId,
      detail: info?.diagnostic ?? (info?.fiberPhase === 'failed' ? 'fiber failed' : undefined),
    })
  }
  return issues
}

/** Every listable bundle that has something to act on, plus its issues. */
export function healthEntries(profile, updates) {
  return profile.bundles
    .filter(isListableBundle)
    .map(bundle => ({ bundle, issues: bundleHealth(bundle, updates.items[bundle.name], profile.plugins) }))
    .filter(entry => entry.issues.length > 0)
}

/** Counts for the health cards and the topbar badge. */
export function healthCounts(profile, updates) {
  const listable = profile.bundles.filter(isListableBundle)
  const entries = healthEntries(profile, updates)
  return {
    attention: entries.length,
    active: listable.filter(bundle => bundleStatus(bundle) === 'active').length,
    disabled: listable.filter(bundle => bundle.installed && !bundle.enabled && !bundle.official && bundle.readOnlyReason === undefined).length,
    problems: entries.filter(entry => entry.issues.some(issue => issue.kind === 'error' || issue.kind === 'missing' || issue.kind === 'update-error' || issue.kind === 'row-failed')).length,
    rowProblems: entries.reduce((sum, entry) => sum + entry.issues.filter(issue => issue.kind === 'row-failed').length, 0),
    updates: listable.filter(bundle => updates.items[bundle.name]?.status === 'listed').length,
  }
}
