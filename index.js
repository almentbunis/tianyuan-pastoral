/**
 * Host half of Plugin Atlas.
 *
 * Deliberately empty: the workspace reads and changes the profile only through
 * the Host's existing typed Remotes (`pluginManager`, `pluginMarket`) and their
 * forwarded events. There is no second catalog, no second installer, no custom
 * HTTP route, and no credential handling. See docs/DETAIL.md for the design.
 */
export function apply() {}
