# Plugin Atlas

A calm, keyboard-first plugin workspace for DeepSeek Harness. It adds one
**Atlas** entry to the left sidebar and opens a single three-pane surface:
filters, a catalog/profile list, and an inspector that stays in context.

## Install

- From this workspace: in DSH open **Plugins → Add plugin** and choose this
  directory, or run `dsh plugin add /absolute/path/to/dsh-plugin-atlas`.
- After an npm release: `dsh plugin add dsh-plugin-atlas`.
- The Atlas sidebar entry appears after the plugin is enabled. On the plugin's
**Plugins** detail page, **Open workbench** switches straight to it.

## Public index

Add this source in **Plugins → Discover → Add index source** (or Atlas → Sources):

```text
https://fastly.jsdelivr.net/gh/almentbunis/tianyuan-pastoral@f9b33d8/market/index.json
```

Or install directly from the repository:

```sh
dsh plugin add github:almentbunis/tianyuan-pastoral
```

## What it does

- **Discover** plugins from the profile's configured [plugin market
  indexes](https://deepseek-harness.github.io/deepseek-harness/guide/plugin-market),
  or add the public community catalog with one click.
- **Installed** shows every bundle in the profile, including Official bundles
  shipped with DSH, with bundle and per-row switches.
- **Updates** checks registry-installed bundles for newer compatible versions
  and updates them with a visible step-by-step result.
- **Install from a spec** accepts a registry name, Git address, path, or
  tarball and inspects it through the Host before changing anything.
- **Quick find** (`⌘K` / `Ctrl+K`) searches the loaded catalog, installed
  bundles, and commands, then opens the result without losing the current view.

Safety is explicit: installation always shows the package facts first, build
scripts stay blocked until you approve them, and no source is installed from
silently.

## Architecture

The Host half is intentionally empty. The Client composes the profile's own
typed Remotes:

- `pluginMarket.listIndexes / search / readEntryDetail / setIndexes`
- `pluginManager.listBundles / listPlugins / inspect / installBundle /
  waitForInstall / cancelInstall / setBundleEnabled / setPluginEnabled /
  listVersions / updateBundle / removeBundle / readBundleDetail`
- forwarded `plugin-manager/*` and `plugin-market/changed` events

There is no second catalog, no second installer, no custom HTTP route, and no
credential handling. One controller owns state and every request is
epoch-guarded so a stale answer cannot overwrite a newer query. React views
subscribe through selector hooks; the controller lives at plugin scope, so
switching panels keeps a search or an installation alive. A compact toast in
`shell.overlay` keeps install progress visible even when the workspace is
closed.

The workspace registers both the `main` panel and the `sidebar.panellist` icon
inside one `remoteAccess.whenAccess()` scope, so an unauthorized peer never
sees a dead entry. All styling uses `--dsw-alias-*` theme tokens.

## Development

```sh
cd dsh-plugin-atlas
pnpm add -D esbuild
node build.mjs
```

`build.mjs` bundles `src/client/index.jsx` into the module-loader factory in
`client.js`; React stays external and comes from the host's module table. The
shipped `client.js` is already built, so installing the directory needs no
build step.

## Limitations

- Market browsing needs at least one configured index. Atlas does not add one
  silently; the empty Discover state offers the community catalog explicitly.
- Git-installed bundles update from their own source, not through Atlas.
- A bundle that reports `restart-required` needs a DSH restart; Atlas says so
  rather than pretending the change is live.
