/** The small shell-overlay notice that keeps install progress visible anywhere. */

import { useEffect } from 'react'
import { IconAlert, IconCheck, IconClose, IconInfo } from './icons.jsx'

const ACTIVE = ['starting', 'running', 'applying', 'cancelling']

function toneIcon(tone) {
  if (tone === 'success') return <IconCheck size={14} />
  if (tone === 'error') return <IconAlert size={14} />
  return <IconInfo size={14} />
}

export function AtlasToast({ t, controller, useAtlas }) {
  const toast = useAtlas(state => state.toast)
  const install = useAtlas(state => state.install)
  const installOpen = useAtlas(state => state.installOpen)
  const activeInstall = install !== null && ACTIVE.includes(install.phase) ? install : null

  useEffect(() => {
    if (toast === null || toast.tone !== 'success') return undefined
    const timer = setTimeout(() => { controller.dismissToast() }, 6000)
    return () => { clearTimeout(timer) }
  }, [toast, controller])

  let announcement = ''
  let card = null

  if (activeInstall !== null) {
    const name = activeInstall.subject?.title === undefined
      ? activeInstall.subject?.name ?? ''
      : controller.resolveText(activeInstall.subject.title)
    const phase = activeInstall.phase === 'applying'
      ? t('installPhaseApplying')
      : activeInstall.phase === 'cancelling'
        ? t('installPhaseCancelling')
        : t('installPhaseInstalling')
    announcement = `${t('toastInstalling', { name })} ${phase}`
    card = (
      <div className="atlas-toast" data-tone="progress">
        <span className="atlas-toast-icon"><span className="atlas-spinner" aria-hidden="true" /></span>
        <div className="atlas-toast-text">
          <span className="atlas-toast-title">{t('toastInstalling', { name })}</span>
          <span className="atlas-toast-detail">{phase}</span>
        </div>
        <button type="button" className="atlas-toast-action" onClick={() => { controller.openInstall() }}>{t('toastAction')}</button>
      </div>
    )
  } else if (toast !== null) {
    announcement = t(toast.textKey, toast.params)
    card = (
      <div className="atlas-toast" data-tone={toast.tone}>
        <span className="atlas-toast-icon">{toneIcon(toast.tone)}</span>
        <div className="atlas-toast-text">
          <span className="atlas-toast-title">{t(toast.textKey, toast.params)}</span>
          {toast.detail === null || toast.detail === undefined || toast.detail === '' ? null : (
            <span className="atlas-toast-detail">{toast.detail}</span>
          )}
          {toast.hint === 'restart' ? <span className="atlas-toast-detail">{t('toastRestart')}</span> : null}
          {toast.hint === 'overridden' ? <span className="atlas-toast-detail">{t('overriddenHint')}</span> : null}
        </div>
        <div className="atlas-toast-controls">
          <button type="button" className="atlas-toast-action" onClick={() => { controller.openToast() }}>{t('toastAction')}</button>
          <button type="button" className="atlas-toast-close" aria-label={t('toastDismiss')} onClick={() => { controller.dismissToast() }}>
            <IconClose size={11} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="atlas-toast-layer">
      <span className="atlas-sr-only" role="status" aria-live="polite">{announcement}</span>
      {card}
    </div>
  )
}
