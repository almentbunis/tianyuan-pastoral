/** A local error boundary: a crashed panel explains itself instead of going blank. */

import React from 'react'
import { AtlasGlyph } from './icons.jsx'
import { PLUGIN_ID, VERSION } from './meta.js'
import { copyText } from './clipboard.js'

export class AtlasBoundary extends React.Component {
  state = { error: null, info: null, copied: false }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    this.setState({ info })
    console.error('[plugin-atlas] workbench crashed', error, info)
  }

  retry = () => {
    this.setState({ error: null, info: null, copied: false })
  }

  copy = async () => {
    const copied = await copyText(JSON.stringify(this.report(), null, 2))
    if (!copied) return
    this.setState({ copied: true })
    setTimeout(() => {
      if (!this.unmounted) this.setState({ copied: false })
    }, 1600)
  }

  componentWillUnmount() {
    this.unmounted = true
  }

  report() {
    const { error, info } = this.state
    return {
      plugin: PLUGIN_ID,
      version: VERSION,
      message: String(error?.message ?? error ?? 'unknown error'),
      stack: String(error?.stack ?? ''),
      componentStack: String(info?.componentStack ?? ''),
      location: typeof window === 'undefined' ? '' : window.location.href,
      userAgent: typeof navigator === 'undefined' ? '' : navigator.userAgent,
    }
  }

  render() {
    if (this.state.error === null) return this.props.children
    return <CrashFallback t={this.props.t} report={this.report()} copied={this.state.copied} onRetry={this.retry} onCopy={this.copy} />
  }
}

function CrashFallback({ t, report, copied, onRetry, onCopy }) {
  const label = key => (typeof t === 'function' ? t(key) : key)
  const details = [report.stack, report.componentStack].filter(Boolean).join('\n\n').slice(0, 6000)
  return (
    <div className="atlas-root" data-atlas-crash="true">
      <div className="atlas-crash">
        <section className="atlas-crash-card" role="alert">
          <span className="atlas-crash-icon"><AtlasGlyph size={22} /></span>
          <h1 className="atlas-crash-title">{label('crashTitle')}</h1>
          <p className="atlas-crash-body">{label('crashBody')}</p>
          {details === '' ? null : <pre className="atlas-crash-stack">{details}</pre>}
          <div className="atlas-crash-actions">
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={onRetry}>{label('retry')}</button>
            <button type="button" className="atlas-btn" onClick={onCopy}>{copied ? label('copied') : label('copyDiagnostics')}</button>
          </div>
          <p className="atlas-crash-meta">{PLUGIN_ID} · v{VERSION}</p>
        </section>
      </div>
    </div>
  )
}
