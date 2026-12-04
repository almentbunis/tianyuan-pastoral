# Publishing Plugin Atlas

## Already done in this workspace

- The plugin is installed in the current DSH profile as a link and is active.
- The release tarball is at `release/dsh-plugin-atlas-1.0.0.tgz`.
- A storefront raster icon is at `assets/icon-180.png`.
- A format-1 DSH index template is at `market/index.template.json`.
- An awesome-dsh-plugin entry template is at `market/awesome-dsh-plugin.template.yml`.

## What public listing still needs

A public listing needs a public install source. This workspace has no GitHub
repository and this environment is not logged in to npm, so the public steps
below must run under your account.

### 1. Create and push the public repository

Use a public GitHub repository named `dsh-plugin-atlas` (or a repository whose
subdirectory contains it). The repository must:

- declare `dsh.bundle` in `package.json` (already present);
- contain `cordis.patch.yml` (already present);
- be at least one day old before an awesome-dsh-plugin PR is accepted;
- carry the `dsh-plugin` topic.

Then add the real repository URL to `package.json`:

```json
"repository": { "type": "git", "url": "https://github.com/<owner>/dsh-plugin-atlas.git" }
```

Commit, add the remote, and push `main`.

### 2. Publish to npm (recommended, optional for listing)

`npm whoami` currently reports no login in this environment. Run these under
your own npm account:

```sh
cd dsh-plugin-atlas
npm login
npm publish --access public
npm view dsh-plugin-atlas version
```

The package name `dsh-plugin-atlas` was reported as unpublished on
2026-10-22; verify it is still available before publishing, otherwise use a
scope such as `@<your-scope>/dsh-plugin-atlas` and update every reference.

An npm publication is not required for the community list, but it gives users
the prebuilt install path and download counts. Without npm, attach
`release/dsh-plugin-atlas-1.0.0.tgz` to a GitHub Release and use the optional
`tarball:` field in the community entry.

### 3. Self-host the format-1 index

1. Copy `market/index.template.json` to a static host as `index.json`.
2. Replace `<GITHUB_OWNER>` in the template.
3. Put a copy of `icon.svg` next to it (the template uses a relative icon).
4. Serve both over `https`.
5. In DSH, open **Plugins → Discover → Add index source** (or Atlas → Sources)
   and add the `index.json` URL.

Do not add the index silently to someone else's profile; it is a user action.

### 4. Submit to awesome-dsh-plugin

1. Fork `https://github.com/awesome-dsh-plugin/awesome-dsh-plugin`.
2. Copy `market/awesome-dsh-plugin.template.yml` to
   `data/plugins/<owner>__dsh-plugin-atlas.yml` and replace `<GITHUB_OWNER>`.
3. Open one PR with that one file. Keep at most three entries per PR.
4. The repository must be at least one day old and declare `dsh.bundle`; the
   description must be accurate and non-promotional.

The same catalog feeds the community `plugins.json`, dsh-market, and the
community index, so a merged entry is the broadest public listing.

## Verification before announcing

- `npm view <name> dist-tags.latest` equals the published version and
  `dist.tarball` downloads.
- A clean profile installs from the index: open Discover, confirm the entry,
  install it, and check the Atlas sidebar icon appears.
- The community entry's description matches what the plugin actually does.
