/** The persistent right-hand inspector: detail, install console, and update console. */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PluginIcon, Switch, Tag } from './common.jsx'
import { AtlasMark, IconAlert, IconArrowUpRight, IconCheck, IconChevronLeft, IconClose, IconDownload, IconExternal, IconInfo, IconPackage, IconPower, IconStar, IconTrash } from './icons.jsx'
import { AtlasMarkdown } from './markdown.jsx'
import { detailKey } from './store.js'
import {
  bundleDescription, bundleStatus, bundleTitle, detailErrorKey, entryDescription, entryTitle, formatDate, isPrerelease,
  modifierKey, presentedVersion, rowPhaseKey, safeExternalUrl, statusLabelKey, updateCandidate, versionCompatible,
} from './helpers.js'

function Section({ title, children, action }) {
  return (
    <section className="atlas-detail-section">
      <div className="atlas-detail-section-head">
        <h3 className="atlas-detail-section-title">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  )
}

function Fact({ label, children }) {
  return (
    <div className="atlas-fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function ExternalLink({ href, children }) {
  const safe = safeExternalUrl(href)
  if (safe === undefined) return <span>{children}</span>
  return <a className="atlas-detail-link" href={safe} target="_blank" rel="noopener noreferrer">{children}<IconExternal size={11} /></a>
}

function ErrorBox({ message, action }) {
  return (
    <div className="atlas-error-box" role="alert">
      <IconAlert size={15} />
      <span>{message}</span>
      {action}
    </div>
  )
}

function Spinner({ label }) {
  return <span className="atlas-inline-loading"><span className="atlas-spinner" aria-hidden="true" />{label}</span>
}

function Checkbox({ checked, onChange, label, disabled }) {
  return (
    <label className="atlas-checkbox">
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(event) => { onChange(event.target.checked) }} />
      <span className="atlas-checkbox-box" aria-hidden="true">{checked ? <IconCheck size={10} /> : null}</span>
      <span>{label}</span>
    </label>
  )
}

function DetailDocument({ t, controller, kind, name, version, language, details }) {
  const key = detailKey(kind, name, version ?? '', language)
  const detail = details[key]
  const documentId = detail?.status === 'ready' && kind === 'market' ? detail.document : undefined
  const sourcePath = detail?.status === 'ready' && kind === 'installed' ? detail.path : undefined
  const resolveImage = useCallback((destination) => {
    try {
      if (kind === 'market') {
        if (documentId === undefined) return undefined
        return new URL(`api/plugin-market/detail-file?document=${encodeURIComponent(documentId)}&path=${encodeURIComponent(destination)}`, globalThis.document.baseURI).href
      }
      if (sourcePath === undefined) return undefined
      const url = new URL('api/plugin-manager/detail-file', globalThis.document.baseURI)
      url.searchParams.set('bundle', name)
      url.searchParams.set('document', sourcePath)
      url.searchParams.set('path', destination)
      return url.href
    } catch {
      return undefined
    }
  }, [documentId, sourcePath, kind, name])

  if (detail === undefined || detail.status === 'loading') return <Spinner label={t('loadDetail')} />
  if (detail.status === 'error') {
    return (
      <ErrorBox
        message={detail.failure?.message ?? t(detailErrorKey(detail.failure))}
        action={<button type="button" className="atlas-btn atlas-btn-sm" onClick={() => { controller.retryDetail(kind, name, language) }}>{t('retry')}</button>}
      />
    )
  }
  if (detail.status === 'empty') return <p className="atlas-muted">{t('readmeUnavailable')}</p>
  return (
    <AtlasMarkdown
      markdown={detail.markdown}
      resolveImage={resolveImage}
      truncatedLabel={t('detailTruncated')}
    />
  )
}

function Versions({ t, controller, entry, language, onInstall, onUpdate }) {
  const [expanded, setExpanded] = useState(false)
  const versions = entry.versions
  const shown = expanded ? versions : versions.slice(0, 6)
  return (
    <Section
      title={t('versions')}
      action={versions.length > 6 ? (
        <button type="button" className="atlas-link-btn" onClick={() => { setExpanded(value => !value) }}>
          {expanded ? t('showLess') : t('showAll')}
        </button>
      ) : undefined}
    >
      <ul className="atlas-versions">
        {shown.map((version) => {
          const installed = entry.installation.installedVersion === version.version
          const compatible = versionCompatible(version)
          return (
            <li key={version.version} className="atlas-version-row">
              <span className="atlas-version-id">{version.version}</span>
              {version.version === entry.defaultVersion ? <Tag tone="info">{t('latest')}</Tag> : null}
              {isPrerelease(version.version) ? <Tag tone="neutral">{t('prerelease')}</Tag> : null}
              {installed ? <Tag tone="success">{t('installedVersion')}</Tag> : null}
              {compatible ? null : <Tag tone="warning">{t('incompatible', { runtime: version.compatibility.runtimeVersion })}</Tag>}
              <span className="atlas-version-date">{formatDate(version.publishTimestamp, language)}</span>
              {version.update === true && compatible ? (
                <button type="button" className="atlas-link-btn" onClick={() => { onUpdate(version) }}>{t('update')}</button>
              ) : entry.installation.status === 'not-installed' && compatible ? (
                <button type="button" className="atlas-link-btn" onClick={() => { onInstall(version) }}>{t('install')}</button>
              ) : null}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

function MarketInspector({ t, controller, entry, listing, language, preferences, details, resolveText }) {
  const title = entryTitle(entry, resolveText)
  const version = presentedVersion(entry)
  const update = updateCandidate(entry)
  const favorite = preferences.favorites.includes(entry.name)
  const installed = entry.installation.status !== 'not-installed'
  const bundle = controller.bundle(entry.name)
  const category = entry.metadata?.category === undefined ? undefined : listing?.metadata?.categories?.[entry.metadata.category]
  const labels = (entry.metadata?.labels ?? [])
    .map(id => listing?.metadata?.labels?.[id])
    .filter(Boolean)
    .slice(0, 4)
  const actions = (
    <div className="atlas-detail-actions">
      {update === undefined ? null : (
        <button type="button" className="atlas-btn atlas-btn-primary atlas-btn-block" onClick={() => { controller.beginUpdate(entry.name, update.version) }}>
          {t('updateTo', { version: update.version })}
        </button>
      )}
      {update === undefined && !installed ? (
        <button
          type="button"
          className="atlas-btn atlas-btn-primary atlas-btn-block"
          disabled={version !== undefined && !versionCompatible(version)}
          title={version === undefined || versionCompatible(version) ? undefined : t('incompatible', { runtime: version.compatibility.runtimeVersion })}
          onClick={() => { controller.beginInstall(entry.name) }}
        >
          <IconDownload size={14} />{t('installAndEnable')}
        </button>
      ) : null}
      {update === undefined && installed && bundle !== undefined ? (
        <button type="button" className="atlas-btn atlas-btn-block" onClick={() => { controller.openInPlugins(entry.name) }}>
          <IconExternal size={13} />{t('openInPlugins')}
        </button>
      ) : null}
      {update === undefined && installed && bundle === undefined ? (
        <span className="atlas-detail-note">{t(entry.installation.status === 'provided' ? 'providedByDsh' : 'installed')}</span>
      ) : null}
    </div>
  )
  return (
    <div className="atlas-inspector-body">
      <div className="atlas-detail-hero">
        <PluginIcon src={entry.icon} title={title} size={52} />
        <div className="atlas-detail-heading">
          <div className="atlas-detail-title-line">
            <h2 className="atlas-detail-title">{title}</h2>
            {version === undefined ? null : <Tag tone="neutral">{version.version}</Tag>}
          </div>
          <span className="atlas-detail-package">{entry.name}</span>
          <span className="atlas-detail-author">
            {entry.author === undefined ? null : <span>{entry.author}</span>}
            {category === undefined ? null : <span>{resolveText(category.title)}</span>}
          </span>
        </div>
        <button
          type="button"
          className="atlas-icon-btn atlas-star atlas-detail-star"
          data-on={favorite ? 'true' : undefined}
          aria-label={favorite ? t('unfavorite') : t('favorite')}
          aria-pressed={favorite}
          onClick={() => { controller.toggleFavorite(entry.name) }}
        >
          <IconStar size={15} filled={favorite} />
        </button>
      </div>
      {actions}
      {entry.description === undefined ? null : <p className="atlas-detail-desc">{entryDescription(entry, resolveText)}</p>}
      {version !== undefined && !versionCompatible(version) ? (
        <p className="atlas-notice" role="note">
          <IconAlert size={13} />
          <span>{t('incompatible', { runtime: version.compatibility.runtimeVersion })}</span>
        </p>
      ) : null}
      <Section title={t('facts')}>
        <dl className="atlas-facts">
          <Fact label={t('version')}>{version?.version ?? '—'}</Fact>
          <Fact label={t('published')}>{version === undefined ? '—' : formatDate(version.publishTimestamp, language, 'long')}</Fact>
          <Fact label={t('packageName')}><code>{entry.name}</code></Fact>
          {entry.author === undefined ? null : <Fact label={t('author')}>{entry.author}</Fact>}
          {category === undefined ? null : <Fact label={t('category')}>{resolveText(category.title)}</Fact>}
          {labels.length === 0 ? null : (
            <Fact label={t('labels')}>
              <span className="atlas-fact-tags">{labels.map(label => <Tag key={resolveText(label.title)} tone="neutral">{resolveText(label.title)}</Tag>)}</span>
            </Fact>
          )}
          {entry.homepage === undefined ? null : <Fact label={t('homepage')}><ExternalLink href={entry.homepage}>{entry.homepage}</ExternalLink></Fact>}
          {entry.repository === undefined ? null : (
            <Fact label={t('repository')}>
              <ExternalLink href={entry.repository.url}>{entry.repository.url}</ExternalLink>
              {entry.repository.directory === undefined ? null : <code className="atlas-fact-dir">{entry.repository.directory}</code>}
            </Fact>
          )}
        </dl>
      </Section>
      <Versions
        t={t} controller={controller} entry={entry} language={language}
        onInstall={(next) => { controller.openInstallMarket(entry, next.version) }}
        onUpdate={(next) => { controller.beginUpdate(entry.name, next.version) }}
      />
      <Section title={t('about')}>
        <DetailDocument t={t} controller={controller} kind="market" name={entry.name} version={version?.version} language={language} details={details} />
      </Section>
    </div>
  )
}

function InstalledInspector({ t, controller, bundle, updates, busy, language, preferences, details, resolveText }) {
  const title = bundleTitle(bundle, resolveText)
  const status = bundleStatus(bundle)
  const favorite = preferences.favorites.includes(bundle.name)
  const bundleBusy = busy[bundle.name] !== undefined
  const readOnly = bundle.readOnlyReason !== undefined
  const updateItem = updates.items[bundle.name]
  const candidate = updateItem?.status === 'listed' ? updateItem.candidate : undefined
  const [confirmRemove, setConfirmRemove] = useState(false)
  const rows = bundle.rows ?? []
  return (
    <div className="atlas-inspector-body">
      <div className="atlas-detail-hero">
        <PluginIcon src={bundle.meta?.icon} title={title} size={52} />
        <div className="atlas-detail-heading">
          <div className="atlas-detail-title-line">
            <h2 className="atlas-detail-title">{title}</h2>
            <Tag tone={status === 'active' ? 'success' : status === 'error' ? 'error' : status === 'available' ? 'info' : 'neutral'}>{t(statusLabelKey(status))}</Tag>
          </div>
          <span className="atlas-detail-package">{bundle.name}</span>
          <span className="atlas-detail-author">{bundle.version === undefined ? null : <span>v{bundle.version}</span>}</span>
        </div>
        <button
          type="button"
          className="atlas-icon-btn atlas-star atlas-detail-star"
          data-on={favorite ? 'true' : undefined}
          aria-label={favorite ? t('unfavorite') : t('favorite')}
          aria-pressed={favorite}
          onClick={() => { controller.toggleFavorite(bundle.name) }}
        >
          <IconStar size={15} filled={favorite} />
        </button>
      </div>
      <div className="atlas-detail-actions">
        {readOnly ? (
          <span className="atlas-detail-note">{t('managedElsewhere')}</span>
        ) : (
          <div className="atlas-detail-toggle-row">
            <span>{bundle.enabled ? t('enabled') : t('disabled')}</span>
            <Switch
              checked={bundle.enabled}
              disabled={bundleBusy}
              label={t('toggleBundle', { name: title })}
              onChange={(enabled) => { void controller.setBundleEnabled(bundle.name, enabled) }}
            />
          </div>
        )}
        {candidate === undefined ? null : (
          <button type="button" className="atlas-btn atlas-btn-primary atlas-btn-block" onClick={() => { controller.beginUpdate(bundle.name, candidate.version) }}>
            {t('updateTo', { version: candidate.version })}
          </button>
        )}
        <button type="button" className="atlas-btn atlas-btn-block" onClick={() => { controller.openInPlugins(bundle.name) }}>
          <IconExternal size={13} />{t('openInPlugins')}
        </button>
      </div>
      {bundle.error === undefined ? null : <ErrorBox message={bundle.error.diagnostic ?? bundle.error.code ?? t('errorUnknown')} />}
      {bundleDescription(bundle, resolveText) === '' ? null : <p className="atlas-detail-desc">{bundleDescription(bundle, resolveText)}</p>}
      <Section title={`${t('rows')}${rows.length === 0 ? '' : ` · ${rows.length}`}`}>
        {rows.length === 0 ? <p className="atlas-muted">{t('noParts')}</p> : (
          <ul className="atlas-parts">
            {rows.map((row) => {
              const info = row.entryId !== undefined ? controller.plugin(row.entryId) : undefined
              const rowTitle = row.meta?.title === undefined ? row.moduleName : resolveText(row.meta.title)
              const rowBusy = row.entryId === undefined ? false : busy[row.entryId] !== undefined
              const rowReadOnly = row.entryId === undefined || info?.readOnlyReason !== undefined
              const enabled = info?.enabled ?? false
              const rowFailed = info?.fiberPhase === 'failed' || info?.diagnostic !== undefined
              return (
                <li key={row.rowId} className="atlas-part" data-failed={rowFailed ? 'true' : undefined}>
                  <span className="atlas-part-dot" data-on={enabled ? 'true' : undefined} aria-hidden="true" />
                  <span className="atlas-part-text">
                    <span className="atlas-part-title">
                      {rowTitle}
                      {rowFailed ? <Tag tone="error">{t('failed')}</Tag> : null}
                    </span>
                    <span className="atlas-part-meta">
                      <code>{row.rowId}</code>
                      <code>{row.moduleName}</code>
                      {info?.fiberPhase === undefined || info?.fiberPhase === null ? null : <span>{t(rowPhaseKey(info.fiberPhase))}</span>}
                    </span>
                    {info?.diagnostic === undefined ? null : <span className="atlas-part-diagnostic">{info.diagnostic}</span>}
                  </span>
                  {row.entryId === undefined || rowReadOnly ? (
                    <span className="atlas-row-note">{t('unaddressable')}</span>
                  ) : (
                    <Switch
                      checked={info?.enabled ?? false}
                      disabled={rowBusy || rowReadOnly}
                      label={t('toggleRow', { name: rowTitle })}
                      onChange={(next) => { void controller.setRowEnabled(row.entryId, next) }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </Section>
      <Section title={t('facts')}>
        <dl className="atlas-facts">
          <Fact label={t('packageName')}><code>{bundle.name}</code></Fact>
          {bundle.version === undefined ? null : <Fact label={t('version')}>{bundle.version}</Fact>}
          <Fact label={t('source')}>{bundle.installed ? (bundle.source ?? t('managedBy')) : t('sourceNotInstalled')}</Fact>
          {bundle.readOnlyReason === undefined ? null : <Fact label={t('managedElsewhere')}>{bundle.readOnlyReason}</Fact>}
          {bundle.update === 'git' ? <Fact label={t('update')}>{t('gitUpdateHint')}</Fact> : null}
        </dl>
      </Section>
      <Section title={t('about')}>
        <DetailDocument t={t} controller={controller} kind="installed" name={bundle.name} version={bundle.version} language={language} details={details} />
      </Section>
      {bundle.removable === true ? (
        <Section title={t('remove')}>
          {confirmRemove ? (
            <div className="atlas-danger">
              <p className="atlas-danger-text">{t('removeBody')}</p>
              <div className="atlas-danger-actions">
                <button type="button" className="atlas-btn" onClick={() => { setConfirmRemove(false) }}>{t('cancel')}</button>
                <button type="button" className="atlas-btn atlas-btn-danger" disabled={bundleBusy} onClick={() => { setConfirmRemove(false); void controller.removeBundle(bundle.name) }}>
                  <IconTrash size={13} />{bundleBusy ? t('removing') : t('confirmRemove')}
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="atlas-btn atlas-btn-danger-quiet" onClick={() => { setConfirmRemove(true) }}>
              <IconTrash size={13} />{t('remove')}
            </button>
          )}
        </Section>
      ) : null}
    </div>
  )
}

function installPendingNames(t, pending) {
  return t('installPendingBuilds', { count: pending.length, names: pending.join(', ') })
}

function UpdateSheet({ t, controller, update, bundle, language, resolveText }) {
  const title = bundle === undefined ? update.name : bundleTitle(bundle, resolveText)
  const stepIndex = update.phase === 'done' ? 3 : update.step === 'install' ? 2 : update.step === 'remove' ? 1 : 0
  const steps = [
    ['updateStepCheck', 0],
    ['updateStepRemove', 1],
    ['updateStepInstall', 2],
  ]
  const running = ['checking', 'removing', 'installing'].includes(update.phase)
  const pending = update.result?.pendingBuilds ?? []
  return (
    <div className="atlas-inspector-body atlas-sheet" role="region" aria-label={t('updatesTitle')}>
      <div className="atlas-sheet-head">
        <div className="atlas-sheet-heading">
          <span className="atlas-sheet-eyebrow">{t('lensUpdates')}</span>
          <h2 className="atlas-sheet-title">{title}</h2>
          <span className="atlas-detail-package">{update.from} → {update.to}</span>
        </div>
        <button type="button" className="atlas-icon-btn" aria-label={t('close')} disabled={running} onClick={() => { controller.closeUpdate() }}><IconClose size={14} /></button>
      </div>
      {running ? (
        <>
          <Spinner label={t('updating')} />
          <ol className="atlas-steps" aria-live="polite">
            {steps.map(([key, index]) => (
              <li key={key} className="atlas-step" data-state={index < stepIndex ? 'done' : index === stepIndex ? 'active' : 'idle'}>
                <span className="atlas-step-mark" aria-hidden="true">{index < stepIndex ? <IconCheck size={10} /> : null}</span>
                <span>{t(key)}</span>
              </li>
            ))}
          </ol>
        </>
      ) : null}
      {update.phase === 'confirm' ? (
        <>
          <p className="atlas-sheet-body">{t('updateTo', { version: update.to })}</p>
          <div className="atlas-sheet-actions">
            <button type="button" className="atlas-btn" onClick={() => { controller.cancelUpdate() }}>{t('cancel')}</button>
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.confirmUpdate() }}>{t('updateNow')}</button>
          </div>
        </>
      ) : null}
      {update.phase === 'done' ? (
        <>
          <p className="atlas-notice" data-tone="success" role="status">
            <IconCheck size={13} />
            <span>{update.result?.application === 'restart-required' ? t('updateRestart', { version: update.to }) : t('updateDone', { version: update.to })}</span>
          </p>
          {update.restore === undefined || update.restore === null ? null : (
            <p className="atlas-notice" role="note"><IconInfo size={13} /><span>{t('updateRestored')}</span></p>
          )}
          <div className="atlas-sheet-actions">
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { controller.closeUpdate() }}>{t('close')}</button>
          </div>
        </>
      ) : null}
      {update.phase === 'failed' ? (
        <>
          {update.cancelled === true ? (
            <p className="atlas-notice" role="status"><IconInfo size={13} /><span>{t('updateCancelled')}</span></p>
          ) : (
            <ErrorBox message={update.failure?.message ?? t('updateFailed')} />
          )}
          {pending.length === 0 || update.cancelled === true ? null : (
            <div className="atlas-builds">
              <p className="atlas-notice" role="note"><IconAlert size={13} /><span>{t('updateNeedsBuilds')}</span></p>
              <p className="atlas-sheet-note">{installPendingNames(t, pending)}</p>
            </div>
          )}
          {update.restore === undefined || update.restore === null ? null : <p className="atlas-notice" role="note"><IconInfo size={13} /><span>{t('updateRestored')}</span></p>}
          <div className="atlas-sheet-actions">
            {pending.length === 0 || update.cancelled === true ? null : (
              <button type="button" className="atlas-btn" onClick={() => { controller.openInPlugins(update.name); controller.closeUpdate() }}>{t('openPluginsForBuilds')}</button>
            )}
            <button type="button" className="atlas-btn" onClick={() => { controller.closeUpdate() }}>{t('close')}</button>
          </div>
        </>
      ) : null}
      {update.phase === 'done' || update.phase === 'failed' ? null : (
        <p className="atlas-sheet-note">{t('releaseNotesUnavailable')}</p>
      )}
    </div>
  )
}

function InstallSubjectFacts({ t, subject, inspection }) {
  return (
    <dl className="atlas-facts atlas-sheet-facts">
      <Fact label={t('packageName')}><code>{subject.name ?? inspection?.name ?? subject.spec}</code></Fact>
      {subject.version === undefined || subject.version === '' ? null : <Fact label={t('version')}>{subject.version}</Fact>}
      <Fact label={t('packageSpec')}><code className="atlas-wrap">{subject.spec}</code></Fact>
      {subject.registry === undefined || subject.registry === null ? null : <Fact label={t('source')}><code className="atlas-wrap">{subject.registry}</code></Fact>}
      {inspection?.host === undefined ? null : <Fact label={t('homepage')}><code>{inspection.host}</code></Fact>}
      {inspection?.bundle === false ? <Fact label={t('rows')}><span className="atlas-warn-text">{t('inspectNoBundle')}</span></Fact> : null}
    </dl>
  )
}

function InstallSteps({ t, install }) {
  const phase = install.phase
  const index = phase === 'done' ? 3 : phase === 'applying' ? 2 : phase === 'running' ? 1 : 0
  const steps = ['installPhaseStarting', 'installPhaseInstalling', 'installPhaseApplying', 'installPhaseDone']
  return (
    <ol className="atlas-steps" aria-live="polite">
      {steps.map((key, step) => (
        <li key={key} className="atlas-step" data-state={step < index ? 'done' : step === index ? 'active' : 'idle'}>
          <span className="atlas-step-mark" aria-hidden="true">{step < index ? <IconCheck size={10} /> : null}</span>
          <span>{t(key)}</span>
          {key === 'installPhaseInstalling' && install.progress?.attempt !== undefined ? (
            <span className="atlas-step-meta">{t('installPhaseAttempt', { index: install.progress.attempt.index, total: install.progress.attempt.total })}</span>
          ) : null}
        </li>
      ))}
    </ol>
  )
}

function InstallSheet({ t, controller, install, language, resolveText }) {
  const subject = install.subject
  const title = subject?.title === undefined || subject.title === '' ? subject?.name ?? t('installSpecTitle') : resolveText(subject.title)
  const busy = ['starting', 'running', 'applying', 'cancelling'].includes(install.phase)
  const logs = install.logs ?? ''
  const close = () => { controller.closeInstall() }
  return (
    <div className="atlas-inspector-body atlas-sheet" role="region" aria-label={t('installSheetTitle', { name: title })}>
      <div className="atlas-sheet-head">
        <div className="atlas-sheet-heading">
          <span className="atlas-sheet-eyebrow">{install.kind === 'manual' ? t('installFromSpec') : t('install')}</span>
          <h2 className="atlas-sheet-title">{install.kind === 'manual' && install.phase === 'input' ? t('installSpecTitle') : t('installSheetTitle', { name: title })}</h2>
          {subject === null || subject === undefined ? null : <span className="atlas-detail-package">{subject.spec}</span>}
        </div>
        <button type="button" className="atlas-icon-btn" aria-label={t('close')} onClick={close}><IconClose size={14} /></button>
      </div>

      {install.phase === 'input' ? (
        <>
          <p className="atlas-sheet-body">{t('installSpecBody')}</p>
          <input
            className="atlas-spec-input"
            value={install.specDraft ?? ''}
            placeholder={t('installSpecPlaceholder')}
            aria-label={t('packageSpec')}
            spellCheck={false}
            autoComplete="off"
            onChange={(event) => { controller.setInstallSpec(event.target.value) }}
            onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); void controller.inspectManual() } }}
          />
          {install.error === null || install.error === undefined ? null : <ErrorBox message={install.error.message ?? t('inspectRefused')} />}
          <div className="atlas-sheet-actions">
            <button type="button" className="atlas-btn" onClick={close}>{t('cancel')}</button>
            <button type="button" className="atlas-btn atlas-btn-primary" disabled={(install.specDraft ?? '').trim() === ''} onClick={() => { void controller.inspectManual() }}>{t('inspect')}</button>
          </div>
        </>
      ) : null}

      {install.phase === 'inspecting' ? <Spinner label={t('inspecting')} /> : null}

      {install.phase === 'confirm' && subject !== null && subject !== undefined ? (
        <>
          <p className="atlas-sheet-body">{t('installConfirmBody')}</p>
          <InstallSubjectFacts t={t} subject={subject} inspection={install.inspection} />
          {subject.compatibility?.compatible === false && subject.compatibility?.exempted !== true ? (
            <p className="atlas-notice" role="note">
              <IconAlert size={13} />
              <span>{t('incompatible', { runtime: subject.compatibility.runtimeVersion })}</span>
            </p>
          ) : null}
          <p className="atlas-notice" role="note"><IconInfo size={13} /><span>{t('installBuildWarning')}</span></p>
          <Checkbox checked={subject.enable !== false} onChange={(enabled) => { controller.setInstallEnabled(enabled) }} label={t('enableAfterInstall')} />
          <div className="atlas-sheet-actions">
            <button type="button" className="atlas-btn" onClick={close}>{t('cancel')}</button>
            <button
              type="button"
              className="atlas-btn atlas-btn-primary"
              disabled={subject.kind === 'manual' && subject.bundle === false}
              onClick={() => { void controller.confirmInstall() }}
            >
              <IconDownload size={13} />{t(subject.enable !== false ? 'installAndEnable' : 'install')}
            </button>
          </div>
        </>
      ) : null}

      {install.phase === 'starting' || install.phase === 'running' || install.phase === 'applying' || install.phase === 'cancelling' ? (
        <>
          <p className="atlas-sr-only" role="status" aria-live="polite">{install.phase === 'applying' ? t('installPhaseApplying') : install.phase === 'cancelling' ? t('installPhaseCancelling') : t('installPhaseInstalling')}</p>
          <Spinner label={install.phase === 'cancelling' ? t('installPhaseCancelling') : t('installPhaseInstalling')} />
          <InstallSteps t={t} install={install} />
          <div className="atlas-sheet-actions">
            <button type="button" className="atlas-btn" disabled={install.phase === 'cancelling'} onClick={() => { void controller.cancelInstall() }}>
              {install.phase === 'cancelling' ? t('installPhaseCancelling') : t('cancelInstall')}
            </button>
            <button type="button" className="atlas-btn" onClick={close}>{t('closeSheet')}</button>
          </div>
        </>
      ) : null}

      {install.phase === 'failed' ? (
        <>
          <ErrorBox message={install.error?.message ?? t('installPhaseFailed')} />
          {install.error?.diagnostic === undefined || install.error.diagnostic === '' ? null : <p className="atlas-sheet-note">{install.error.diagnostic}</p>}
          {install.pendingBuilds.length === 0 ? null : (
            <div className="atlas-builds">
              <p className="atlas-notice" role="note">
                <IconAlert size={13} />
                <span>{t('installPendingBuilds', { count: install.pendingBuilds.length, names: install.pendingBuilds.join(', ') })}</span>
              </p>
              <p className="atlas-sheet-note">{t('approveBuildsHint')}</p>
              <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { controller.approveBuilds() }}>{t('approveBuilds')}</button>
            </div>
          )}
          <div className="atlas-sheet-actions">
            <button type="button" className="atlas-btn" onClick={close}>{t('close')}</button>
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.confirmInstall() }}>{t('retry')}</button>
          </div>
        </>
      ) : null}

      {install.phase === 'done' ? (
        <>
          <p className="atlas-notice" data-tone="success" role="status">
            <IconCheck size={13} />
            <span>
              {install.result?.application === 'restart-required'
                ? t('installRestart')
                : install.result?.application === 'overridden'
                  ? t('installOverridden')
                  : install.result?.enabled === false
                    ? t('installDisabled')
                    : t('installApplied')}
            </span>
          </p>
          <div className="atlas-sheet-actions">
            {install.result?.bundle === undefined ? null : (
              <button type="button" className="atlas-btn" onClick={() => { controller.select('installed', install.result.bundle); controller.closeInstall() }}>
                {t('open')}
              </button>
            )}
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={close}>{t('close')}</button>
          </div>
        </>
      ) : null}

      {install.phase === 'cancelled' ? (
        <>
          <p className="atlas-notice" role="status"><IconInfo size={13} /><span>{t('installPhaseCancelled')}</span></p>
          <div className="atlas-sheet-actions">
            <button type="button" className="atlas-btn" onClick={close}>{t('close')}</button>
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.confirmInstall() }}>{t('retry')}</button>
          </div>
        </>
      ) : null}

      {install.phase === 'unknown' ? (
        <>
          <p className="atlas-notice" role="status"><IconInfo size={13} /><span>{t('installPhaseUnknown')}</span></p>
          <div className="atlas-sheet-actions"><button type="button" className="atlas-btn" onClick={close}>{t('close')}</button></div>
        </>
      ) : null}

      {logs === '' || busy === false && install.phase !== 'failed' && install.phase !== 'done' ? null : (
        <div className="atlas-log">
          <button type="button" className="atlas-link-btn" onClick={() => { controller.setInstallLogOpen(!install.logOpen) }} aria-expanded={install.logOpen}>
            {install.logOpen ? t('hideLog') : t('viewLog')}
          </button>
          {install.logOpen ? <pre className="atlas-log-pre">{logs}</pre> : null}
        </div>
      )}
    </div>
  )
}

function EmptyInspector({ t }) {
  return (
    <div className="atlas-inspector-empty">
      <span className="atlas-empty-mark"><AtlasMark size={40} /></span>
      <h2 className="atlas-empty-title">{t('selectHint')}</h2>
      <p className="atlas-empty-body">{t('selectHintBody', { kbd: modifierKey(t) })}</p>
      <div className="atlas-empty-hints">
        <span><kbd className="atlas-kbd">{modifierKey(t)} K</kbd> {t('quickFind')}</span>
        <span><IconPackage size={13} /> {t('lensInstalled')}</span>
        <span><IconDownload size={13} /> {t('lensUpdates')}</span>
      </div>
    </div>
  )
}

/**
 * The persistent inspector. Install and update consoles replace the detail
 * body until they are closed, so an operation never loses its context.
 */
export function AtlasInspector({ t, controller, lens, sources, listing, profile, updates, selected, install, installOpen, update, language, resolveText, preferences, details, busy, onClose }) {
  const consoleOpen = (installOpen && install !== null) || update !== null
  const sheetRef = useRef(null)
  const restoreRef = useRef(null)
  useEffect(() => {
    if (!consoleOpen) return undefined
    restoreRef.current = document.activeElement
    const frame = requestAnimationFrame(() => { sheetRef.current?.focus() })
    return () => {
      cancelAnimationFrame(frame)
      const previous = restoreRef.current
      if (previous !== null && typeof previous.focus === 'function') previous.focus()
    }
  }, [consoleOpen])
  useEffect(() => {
    if (!consoleOpen) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      if (controller.state.installOpen && controller.state.install !== null) controller.closeInstall()
      else if (controller.state.update !== null) controller.closeUpdate()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [consoleOpen, controller])
  const entity = useMemo(() => {
    if (selected === null) return null
    if (selected.kind === 'market') {
      const entry = controller.entry(selected.name)
      return entry === undefined ? null : { kind: 'market', entry }
    }
    const bundle = controller.bundle(selected.name)
    return bundle === undefined ? null : { kind: 'installed', bundle }
  }, [selected, controller, listing?.fetchedAt, listing?.entries, profile.bundles])

  let body
  if (installOpen && install !== null) {
    body = <InstallSheet t={t} controller={controller} install={install} language={language} resolveText={resolveText} />
  } else if (update !== null) {
    body = <UpdateSheet t={t} controller={controller} update={update} bundle={controller.bundle(update.name)} language={language} resolveText={resolveText} />
  } else if (entity?.kind === 'market') {
    body = <MarketInspector t={t} controller={controller} entry={entity.entry} listing={listing} language={language} preferences={preferences} details={details} resolveText={resolveText} />
  } else if (entity?.kind === 'installed') {
    body = <InstalledInspector key={entity.bundle.name} t={t} controller={controller} bundle={entity.bundle} updates={updates} busy={busy} language={language} preferences={preferences} details={details} resolveText={resolveText} />
  } else {
    body = <EmptyInspector t={t} />
  }
  return (
    <aside className="atlas-inspector" aria-label={t('details')}>
      <button type="button" className="atlas-icon-btn atlas-inspector-close" aria-label={t('close')} onClick={onClose}>
        <IconChevronLeft size={15} />
      </button>
      <div className="atlas-inspector-scroll">
        <div ref={sheetRef} tabIndex={-1} className={consoleOpen ? 'atlas-console-focus' : undefined}>{body}</div>
      </div>
    </aside>
  )
}
