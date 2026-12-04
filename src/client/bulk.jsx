/** Batch update confirmation and its global progress/summary overlay. */

import { useEffect } from 'react'
import { AtlasGlyph } from './icons.jsx'
import { bundleTitle, truncate } from './helpers.js'

export function BulkUpdateConfirm({ t, count, onCancel, onConfirm }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onCancel])
  return (
    <div className="atlas-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel() }}>
      <section className="atlas-confirm" role="dialog" aria-modal="true" aria-labelledby="atlas-bulk-title">
        <h2 className="atlas-confirm-title" id="atlas-bulk-title">{t('bulkUpdateTitle', { count })}</h2>
        <p className="atlas-confirm-body">{t('bulkUpdateBody')}</p>
        <div className="atlas-confirm-actions">
          <button type="button" className="atlas-btn" onClick={onCancel}>{t('cancel')}</button>
          <button type="button" className="atlas-btn atlas-btn-primary" onClick={onConfirm}>{t('bulkUpdateConfirm')}</button>
        </div>
      </section>
    </div>
  )
}

export function BulkUpdateOverlay({ t, controller, bulk, resolveText }) {
  useEffect(() => {
    if (bulk.finished !== true) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') controller.dismissBulk()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [bulk.finished, controller])

  const title = bulk.finished === true
    ? bulk.stopped === true ? t('bulkUpdateStoppedTitle') : t('bulkUpdateFinished')
    : t('bulkUpdateRunning')
  const current = bulk.current === null ? null : controller.bundle(bulk.current)
  const currentName = current === undefined || current === null ? bulk.current : bundleTitle(current, resolveText)
  const step = bulk.step === 'remove'
    ? t('updateStepRemove')
    : bulk.step === 'install'
      ? t('updateStepInstall')
      : t('updateStepCheck')
  const failures = bulk.failures ?? []
  return (
    <div className="atlas-overlay">
      <section className="atlas-confirm atlas-bulk" role="dialog" aria-modal="true" aria-labelledby="atlas-bulk-progress-title">
        <span className="atlas-bulk-icon"><AtlasGlyph size={22} /></span>
        <h2 className="atlas-confirm-title" id="atlas-bulk-progress-title">{title}</h2>
        <p className="atlas-confirm-body">{t('bulkUpdateProgress', { done: bulk.done, total: bulk.total })}</p>
        {bulk.finished === true ? null : (
          <p className="atlas-bulk-current">
            {currentName === null ? t('bulkUpdatePreparing') : t('bulkUpdateCurrent', { name: currentName })}
            <span className="atlas-bulk-step">{step}</span>
          </p>
        )}
        {bulk.stopped === true && bulk.finished !== true ? <p className="atlas-confirm-body">{t('bulkUpdateStopping')}</p> : null}
        {failures.length === 0 ? null : (
          <div className="atlas-bulk-failures">
            <h3>{t('bulkUpdateFailures', { count: failures.length })}</h3>
            <ul>
              {failures.slice(0, 5).map(failure => (
                <li key={failure.name}>
                  <code>{failure.name}</code>
                  <span>{truncate(failure.message ?? t('errorUnknown'), 160)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="atlas-confirm-actions">
          {bulk.finished === true ? (
            <button type="button" className="atlas-btn atlas-btn-primary" onClick={() => { controller.dismissBulk() }}>{t('close')}</button>
          ) : (
            <button type="button" className="atlas-btn" disabled={bulk.stopped === true} onClick={() => { controller.stopBulk() }}>
              {bulk.stopped === true ? t('bulkUpdateStopping') : t('stopAfterCurrent')}
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
