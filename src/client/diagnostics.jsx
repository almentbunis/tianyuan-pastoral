/** A read-only snapshot of the panel's runtime, with copy and retry controls. */

import { useEffect, useState } from 'react'
import { IconClose } from './icons.jsx'
import { copyText } from './clipboard.js'

function Value({ children }) {
  return <dd className="atlas-diagnostics-value">{children}</dd>
}

export function DiagnosticsDialog({ t, controller, sources, onClose }) {
  const [copied, setCopied] = useState(false)
  const data = controller.diagnostics()
  const text = JSON.stringify(data, null, 2)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const copy = async () => {
    const ok = await copyText(text)
    if (!ok) return
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="atlas-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="atlas-diagnostics" role="dialog" aria-modal="true" aria-labelledby="atlas-diagnostics-title">
        <header className="atlas-diagnostics-head">
          <div>
            <h2 className="atlas-diagnostics-title" id="atlas-diagnostics-title">{t('diagnosticsTitle')}</h2>
            <p className="atlas-diagnostics-note">{t('diagnosticsBody')}</p>
          </div>
          <button type="button" className="atlas-icon-btn" onClick={onClose} aria-label={t('close')}>
            <IconClose size={13} />
          </button>
        </header>
        <div className="atlas-diagnostics-body">
          <dl className="atlas-diagnostics-grid">
            <dt>Plugin</dt><Value>{data.plugin} · v{data.version}</Value>
            <dt>Panel</dt><Value>{data.panelActive ?? 'unknown'}</Value>
            <dt>Locale</dt><Value>{data.locale}</Value>
            <dt>Services</dt><Value>manager {data.services.pluginManager ? 'yes' : 'no'} · market {data.services.pluginMarket ? 'yes' : 'no'}</Value>
            <dt>Sources</dt><Value>{data.sources.status} · {data.sources.count} configured</Value>
            <dt>Profile</dt><Value>{data.profile.status} · {data.profile.bundles} bundles · {data.profile.plugins} plugins</Value>
            <dt>Catalog</dt><Value>{data.listing === null ? 'not loaded' : `${data.listing.status} · ${data.listing.entries} entries`}</Value>
            <dt>Details</dt><Value>{data.details} cached</Value>
            <dt>Updates</dt><Value>{data.updates.status}</Value>
            <dt>Install</dt><Value>{data.install ?? 'idle'}</Value>
          </dl>
          <pre className="atlas-diagnostics-pre">{text}</pre>
        </div>
        <footer className="atlas-diagnostics-actions">
          <button type="button" className="atlas-btn" onClick={() => { controller.profileChanged(); void controller.sourcesChanged() }}>{t('retryLoad')}</button>
          {data.services.pluginMarket ? null : (
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.enableMarket() }} disabled={sources.enabling}>
              {sources.enabling ? t('enablingMarket') : t('enableMarket')}
            </button>
          )}
          <button type="button" className="atlas-btn" onClick={copy}>{copied ? t('copied') : t('copyDiagnostics')}</button>
          <button type="button" className="atlas-btn atlas-btn-primary" onClick={onClose}>{t('close')}</button>
        </footer>
      </section>
    </div>
  )
}
