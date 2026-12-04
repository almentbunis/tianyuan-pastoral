/** Market source management: the profile's configured plugin market indexes. */

import { useEffect, useRef, useState } from 'react'
import { IconAlert, IconCheck, IconClose, IconInfo, IconPlus, IconTrash } from './icons.jsx'
import { indexLabel } from './helpers.js'

export function SourcesDialog({ t, controller, sources, resolveText }) {
  const [draft, setDraft] = useState('')
  const [confirming, setConfirming] = useState(null)
  const inputRef = useRef(null)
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

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (confirming !== null) { setConfirming(null); return }
        controller.closeSources()
        return
      }
      if (event.key !== 'Tab') return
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
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [controller, confirming])

  useEffect(() => {
    const value = draft.trim()
    if (value !== '' && sources.indexes.some(index => index.url === value)) setDraft('')
  }, [sources.indexes, draft])

  const submit = (event) => {
    event.preventDefault()
    const value = draft.trim()
    if (value === '') return
    void controller.addSource(value)
  }

  const ready = sources.status === 'ready' && !sources.saving
  const errorText = sources.error === null
    ? null
    : sources.error.kind === 'invalid'
      ? t('sourceInvalid')
      : sources.error.kind === 'duplicate'
        ? t('sourceDuplicate')
        : sources.error.kind === 'unavailable'
          ? t('sourceUnavailable')
          : t('sourceFailed')

  return (
    <div className="atlas-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) controller.closeSources() }}>
      <div ref={dialogRef} className="atlas-sources" role="dialog" aria-modal="true" aria-label={t('sourcesTitle')}>
        <div className="atlas-sheet-head">
          <div className="atlas-sheet-heading">
            <span className="atlas-sheet-eyebrow">{t('openSources')}</span>
            <h2 className="atlas-sheet-title">{t('sourcesTitle')}</h2>
          </div>
          <button type="button" className="atlas-icon-btn" aria-label={t('close')} onClick={() => { controller.closeSources() }}><IconClose size={14} /></button>
        </div>
        <p className="atlas-sheet-body">{t('sourcesDescription')}</p>

        {sources.indexes.length === 0 ? (
          <div className="atlas-sources-empty">
            <p className="atlas-notice" role="note"><IconInfo size={13} /><span>{t('noSourcesBody')}</span></p>
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { void controller.addCommunitySource() }} disabled={!ready}>
              <IconPlus size={13} />{t('addCommunity')}
            </button>
            <p className="atlas-sheet-note">{t('communityHint')}</p>
          </div>
        ) : (
          <ul className="atlas-source-list">
            {sources.indexes.map((index) => {
              const active = sources.selected === index.url
              return (
                <li key={index.url} className="atlas-source-row" data-active={active ? 'true' : undefined}>
                  <button
                    type="button"
                    className="atlas-source-row-main"
                    aria-current={active ? 'true' : undefined}
                    aria-label={t('useSource')}
                    disabled={!ready}
                    onClick={() => { controller.selectSource(index.url); controller.closeSources() }}
                  >
                    <span className="atlas-source-radio" data-on={active ? 'true' : undefined} aria-hidden="true">
                      {active ? <IconCheck size={9} /> : null}
                    </span>
                    <span className="atlas-source-row-text">
                      <span className="atlas-source-row-title">
                        {indexLabel(index, resolveText)}
                        {active ? <span className="atlas-source-row-active">{t('currentSource')}</span> : null}
                      </span>
                      <code className="atlas-source-row-url">{index.url}</code>
                      {index.error === undefined ? null : <span className="atlas-source-row-error">{index.error}</span>}
                    </span>
                  </button>
                  {confirming === index.url ? (
                    <span className="atlas-source-remove-confirm">
                      <button type="button" className="atlas-btn atlas-btn-sm atlas-btn-danger" disabled={!ready} onClick={() => { setConfirming(null); void controller.removeSource(index.url) }}>
                        {t('removeSourceNow')}
                      </button>
                      <button type="button" className="atlas-icon-btn" aria-label={t('cancel')} onClick={() => { setConfirming(null) }}><IconClose size={12} /></button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="atlas-icon-btn atlas-icon-btn-danger"
                      aria-label={t('removeSourceNamed', { url: index.url })}
                      title={t('removeSource')}
                      disabled={!ready}
                      onClick={() => { setConfirming(index.url) }}
                    >
                      <IconTrash size={14} />
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        )}

        <form className="atlas-source-form" onSubmit={submit}>
          <input
            ref={inputRef}
            className="atlas-spec-input"
            value={draft}
            placeholder={t('sourcePlaceholder')}
            aria-label={t('sourceUrl')}
            spellCheck={false}
            autoComplete="off"
            disabled={!ready}
            onChange={(event) => { setDraft(event.target.value) }}
          />
          <button type="submit" className="atlas-btn atlas-btn-primary" disabled={!ready || draft.trim() === ''}>
            <IconPlus size={13} />{t('addSource')}
          </button>
        </form>
        {sources.status === 'ready' ? null : (
          <div className="atlas-source-wait">
            <p className="atlas-sheet-note">{t('sourceWait')}</p>
            {sources.status === 'error' ? <button type="button" className="atlas-btn atlas-btn-sm" onClick={() => { void controller.loadSources() }}>{t('retry')}</button> : null}
          </div>
        )}
        {errorText === null ? null : (
          <p className="atlas-form-error" role="alert"><IconAlert size={13} />{sources.error.kind === 'not-ready' ? t('sourceWait') : errorText}</p>
        )}
        <p className="atlas-sheet-note">{t('communityHint')}</p>
      </div>
    </div>
  )
}
