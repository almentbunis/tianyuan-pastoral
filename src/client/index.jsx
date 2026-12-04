/**
 * Plugin Atlas, browser half.
 *
 * The workspace is a client composition over the Host's existing typed
 * `pluginManager` and `pluginMarket` Remotes. It registers one sidebar icon,
 * the `main` panel it opens, and a small install notice in `shell.overlay`.
 * Everything is owned by a Cordis effect so an unauthorized peer, a withdrawn
 * permission, or an unloaded plugin removes the whole surface cleanly.
 */

import styles from './styles.css'
import { AtlasPanel, AtlasPanelIcon } from './ui.jsx'
import { AtlasGlyph } from './icons.jsx'
import { AtlasToast } from './toast.jsx'
import { AtlasBoundary } from './boundary.jsx'
import { AtlasController, PANEL_ID } from './store.js'
import { NS, en, zh } from './locale.js'

export const inject = ['slots', 'locale', 'remote', 'remote.pluginManager', 'layout', 'remoteAccess']

/** The main panel always explains a render failure instead of leaving a blank slot. */
function AtlasPanelEntry(props) {
  return (
    <AtlasBoundary t={props.t}>
      <AtlasPanel {...props} />
    </AtlasBoundary>
  )
}

/** A detail-page action that appears only for this bundle or one of its rows. */
function OpenWorkbenchButton({ t, subject, open }) {
  if (subject?.pkg?.name !== 'dsh-plugin-atlas') return null
  if (subject.kind !== 'bundle' && subject.kind !== 'row') return null
  return (
    <button type="button" className="atlas-btn atlas-btn-sm" onClick={open}>
      <AtlasGlyph size={13} />
      {t('openWorkbench')}
    </button>
  )
}

/** A larger, unmissable workbench entry under the detail content. */
function OpenWorkbenchSection({ t, subject, open }) {
  if (subject?.pkg?.name !== 'dsh-plugin-atlas') return null
  if (subject.kind !== 'bundle' && subject.kind !== 'row') return null
  return (
    <section className="atlas-detail-section atlas-open-workbench">
      <div className="atlas-open-workbench-text">
        <h3 className="atlas-open-workbench-title">{t('openWorkbenchTitle')}</h3>
        <p className="atlas-open-workbench-body">{t('openWorkbenchBody')}</p>
      </div>
      <button type="button" className="atlas-btn atlas-btn-primary" onClick={open}>
        <AtlasGlyph size={14} />
        {t('openWorkbench')}
      </button>
    </section>
  )
}

export function apply(ctx) {
  const t = ctx.locale.bind(NS)
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'plugin-atlas: dictionaries')

  ctx.effect(() => {
    const element = document.createElement('style')
    element.dataset.pluginAtlas = 'styles'
    element.textContent = styles
    document.head.appendChild(element)
    return () => { element.remove() }
  }, 'plugin-atlas: styles')

  const controller = new AtlasController(ctx)
  controller.setPanelActive(ctx.layout.panelInfo.getSnapshot().activePanelId === PANEL_ID)
  ctx.effect(() => () => controller.dispose(), 'plugin-atlas: controller')

  const face = () => ({
    // The renderer synthesizes `t` from `locale: NS`; `useLocale` is a hook
    // source like any other and must be contributed explicitly.
    hooks: { atlas: controller, locale: ctx.locale },
    controller,
    resolveText: text => controller.resolveText(text),
  })

  // A peer that cannot list the profile's bundles must not see a dead entry.
  // The generators below are re-run when that permission changes.
  ctx.remoteAccess.whenAccess('pluginManager/listBundles', function* () {
    // Changes made while access was withdrawn reached no listener. Re-read now
    // that this scope is live again; the first run leaves boot to the panel.
    if (controller.state.booted) {
      controller.profileChanged()
      void controller.sourcesChanged()
    }
    yield ctx.remote.$on('plugin-manager/changed', () => { controller.profileChanged() })
    yield ctx.remote.$on('plugin-manager/install-state', progress => { controller.onInstallState(progress) })
    yield ctx.remote.$on('plugin-manager/install-log', chunk => { controller.onInstallLog(chunk) })
    yield ctx.remote.$on('plugin-manager/update-state', progress => { controller.onUpdateState(progress) })
    yield ctx.remote.$on('plugin-market/changed', () => { void controller.sourcesChanged() })
    yield ctx.on('connection/reset', () => { controller.reset() })

    // Close transient surfaces when this panel is no longer the active one;
    // a running install keeps going at the Host and stays in the overlay.
    yield ctx.layout.panelInfo.subscribe(() => {
      const active = ctx.layout.panelInfo.getSnapshot().activePanelId === PANEL_ID
      controller.setPanelActive(active)
      if (active) return
      controller.closePalette()
      controller.closeSources()
      controller.toggleRail(false)
    })

    // Cmd/Ctrl+K opens quick find only while Atlas is the active panel, so it
    // never steals a shortcut from the conversation or another plugin.
    yield ctx.effect(() => {
      const onKeyDown = (event) => {
        if (!(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== 'k') return
        if (ctx.layout.panelInfo.getSnapshot().activePanelId !== PANEL_ID) return
        event.preventDefault()
        if (controller.state.paletteOpen) controller.closePalette()
        else controller.openPalette()
      }
      document.addEventListener('keydown', onKeyDown)
      return () => { document.removeEventListener('keydown', onKeyDown) }
    }, 'plugin-atlas: quick find shortcut')

    yield ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
      inject: face,
    }, AtlasPanelEntry))

    yield ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 2,
      label: () => t('panel'),
      locale: NS,
    }, AtlasPanelIcon))

    yield ctx.slots.inject('shell.overlay', () => ctx.slots.register({
      name: 'shell.overlay',
      id: 'dsh-plugin-atlas.toast',
      locale: NS,
      inject: face,
    }, AtlasToast))

    // The Plugins detail page is a management page, not the workbench. Give it
    // a direct switch for this bundle and its rows.
    yield ctx.slots.inject('plugins.detail.actions', () => ctx.slots.register({
      name: 'plugins.detail.actions',
      id: 'dsh-plugin-atlas.open-workbench',
      locale: NS,
      inject: () => ({ open: () => { ctx.layout.selectPanel(PANEL_ID) } }),
    }, OpenWorkbenchButton))

    yield ctx.slots.inject('plugins.detail.section', () => ctx.slots.register({
      name: 'plugins.detail.section',
      id: 'dsh-plugin-atlas.open-workbench-section',
      locale: NS,
      inject: () => ({ open: () => { ctx.layout.selectPanel(PANEL_ID) } }),
    }, OpenWorkbenchSection))
  })
}
