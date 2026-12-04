window.__ModuleLoader__.load({
  id: 'dsh-plugin-atlas',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/styles.css
var styles_default = "/*\n * Plugin Atlas styles. Every color comes from a --dsw-alias-* token; the only\n * literals are the transparent mixes and the primary-button foreground\n * fallback for hosts that do not publish a foreground token.\n */\n\n.atlas-root {\n  --atlas-rail: 216px;\n  --atlas-inspector: 370px;\n  --atlas-gap: 12px;\n  --atlas-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);\n  --atlas-hover-strong: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);\n  --atlas-selected: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);\n  --atlas-brand-soft: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);\n  --atlas-brand-line: color-mix(in srgb, var(--dsw-alias-brand-primary) 34%, transparent);\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  height: 100%;\n  min-height: 0;\n  padding: calc(20px + var(--dsh-frame-top-clearance, 0px)) clamp(16px, 2.4vw, 30px) 14px;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 1.45;\n  background-image: radial-gradient(1200px 360px at 18% -8%, color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, transparent), transparent 62%);\n}\n\n.atlas-root *,\n.atlas-root *::before,\n.atlas-root *::after {\n  box-sizing: border-box;\n}\n\n.atlas-root ::selection {\n  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);\n}\n\n.atlas-root :focus-visible,\n.atlas-overlay :focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: 2px;\n}\n\n.atlas-root button,\n.atlas-root input,\n.atlas-overlay button,\n.atlas-overlay input {\n  font: inherit;\n}\n\n/* ---- top bar ---------------------------------------------------------- */\n\n.atlas-topbar {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  flex: none;\n  min-height: 40px;\n  padding: 0 2px;\n}\n\n.atlas-brand {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  min-width: 0;\n  flex: none;\n}\n\n.atlas-brand-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  background: var(--atlas-brand-soft);\n  color: var(--dsw-alias-brand-primary);\n  border: 0.5px solid var(--atlas-brand-line);\n}\n\n.atlas-brand-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  line-height: 1.2;\n}\n\n.atlas-brand-title {\n  font-size: 15px;\n  font-weight: 650;\n  letter-spacing: -0.012em;\n  white-space: nowrap;\n}\n\n.atlas-brand-subtitle {\n  margin-top: 2px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.atlas-lenses {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-layer-2);\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  flex: none;\n}\n\n.atlas-lens {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 26px;\n  padding: 0 10px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12.5px;\n  font-weight: 550;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: color 120ms ease, background-color 120ms ease;\n}\n\n.atlas-lens:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-lens[data-active='true'] {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: 0 0 0 0.5px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent), 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n}\n\n.atlas-lens-count {\n  min-width: 16px;\n  height: 15px;\n  padding: 0 4px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n}\n\n.atlas-lens[data-active='true'] .atlas-lens-count {\n  background: var(--atlas-brand-soft);\n  color: var(--dsw-alias-brand-primary);\n}\n\n.atlas-top-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-left: auto;\n  flex: none;\n}\n\n.atlas-install-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 28px;\n  padding: 0 9px;\n  border: 0.5px solid var(--atlas-brand-line);\n  border-radius: 8px;\n  background: var(--atlas-brand-soft);\n  color: var(--dsw-alias-brand-primary);\n  font-size: 11.5px;\n  font-weight: 550;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.atlas-quickfind {\n  gap: 7px !important;\n  color: var(--dsw-alias-label-secondary) !important;\n}\n\n.atlas-quickfind-label {\n  font-size: 12px;\n}\n\n.atlas-kbd {\n  display: inline-flex;\n  align-items: center;\n  height: 18px;\n  padding: 0 5px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 5px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 10px;\n  line-height: 1;\n  white-space: nowrap;\n}\n\n.atlas-filter-btn {\n  display: none !important;\n}\n\n/* ---- workspace -------------------------------------------------------- */\n\n.atlas-workspace {\n  position: relative;\n  display: grid;\n  grid-template-columns: var(--atlas-rail) minmax(0, 1fr) var(--atlas-inspector);\n  gap: var(--atlas-gap);\n  flex: 1;\n  min-height: 0;\n}\n\n.atlas-backdrop {\n  display: none;\n  position: absolute;\n  inset: -4px;\n  z-index: 5;\n  border-radius: 16px;\n  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);\n  backdrop-filter: blur(3px);\n}\n\n/* ---- rail ------------------------------------------------------------- */\n\n.atlas-rail {\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 13px 12px 14px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-layer-1);\n  scrollbar-width: thin;\n  scrollbar-color: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent) transparent;\n}\n\n.atlas-section {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  min-width: 0;\n}\n\n.atlas-section[data-muted='true'] {\n  opacity: 0.7;\n}\n\n.atlas-section-title {\n  margin: 0;\n  padding: 0 4px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  font-weight: 650;\n  letter-spacing: 0.075em;\n  text-transform: uppercase;\n}\n\n.atlas-source {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  padding: 7px 8px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 9px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 120ms ease, border-color 120ms ease;\n}\n\n.atlas-source:hover {\n  background: var(--atlas-hover-strong);\n  border-color: var(--dsw-alias-border-l2);\n}\n\n.atlas-source-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 26px;\n  height: 26px;\n  border-radius: 7px;\n  flex: none;\n  background: var(--atlas-brand-soft);\n  color: var(--dsw-alias-brand-primary);\n}\n\n.atlas-source-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n  line-height: 1.25;\n}\n\n.atlas-source-name {\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.atlas-source-meta {\n  margin-top: 2px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.atlas-source-chevron {\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-rail-error {\n  margin: 0;\n  padding: 0 4px;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11px;\n  line-height: 1.4;\n}\n\n.atlas-rail-muted {\n  margin: 0;\n  padding: 0 4px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n.atlas-nav-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n\n.atlas-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  width: 100%;\n  min-height: 27px;\n  padding: 4px 7px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 110ms ease, color 110ms ease;\n}\n\n.atlas-nav-item:hover {\n  background: var(--atlas-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-nav-item[data-active='true'] {\n  background: var(--atlas-selected);\n  color: var(--dsw-alias-brand-primary);\n  font-weight: 600;\n}\n\n.atlas-nav-item > span:first-child {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.atlas-nav-item-icon,\n.atlas-nav-item-compact {\n  font-size: 11.5px;\n}\n\n.atlas-nav-count {\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n}\n\n.atlas-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  padding: 1px 2px;\n}\n\n.atlas-chip {\n  max-width: 100%;\n  height: 22px;\n  padding: 0 8px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 999px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n}\n\n.atlas-chip:hover {\n  border-color: var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-chip[data-active='true'] {\n  border-color: var(--atlas-brand-line);\n  background: var(--atlas-brand-soft);\n  color: var(--dsw-alias-brand-primary);\n}\n\n.atlas-summary {\n  display: flex;\n  align-items: baseline;\n  gap: 7px;\n  padding: 2px 4px 4px;\n}\n\n.atlas-summary-number {\n  font-size: 24px;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  font-variant-numeric: tabular-nums;\n  line-height: 1;\n}\n\n.atlas-summary-label {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n\n.atlas-ellipsis {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ---- list pane -------------------------------------------------------- */\n\n.atlas-list-pane {\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-layer-1);\n  overflow: hidden;\n}\n\n.atlas-list-head {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 11px 13px 9px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n  flex: none;\n}\n\n.atlas-list-tools {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.atlas-search {\n  position: relative;\n  display: flex;\n  align-items: center;\n  flex: 1;\n  min-width: 0;\n}\n\n.atlas-search-icon {\n  position: absolute;\n  left: 9px;\n  color: var(--dsw-alias-label-secondary);\n  pointer-events: none;\n}\n\n.atlas-search-input {\n  width: 100%;\n  height: 30px;\n  padding: 0 30px 0 29px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-size: 12.5px;\n  outline: none;\n  transition: border-color 120ms ease, background-color 120ms ease;\n}\n\n.atlas-search-input::placeholder {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-search-input:focus {\n  border-color: var(--atlas-brand-line);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.atlas-search-input::-webkit-search-cancel-button {\n  display: none;\n}\n\n.atlas-search-clear {\n  position: absolute;\n  right: 5px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 21px;\n  height: 21px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n\n.atlas-search-clear:hover {\n  background: var(--atlas-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-segmented {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  flex: none;\n}\n\n.atlas-segmented-item {\n  height: 24px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.atlas-segmented-item:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-segmented-item[data-active='true'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n  box-shadow: 0 0 0 0.5px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);\n}\n\n.atlas-list-sub {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 18px;\n  flex-wrap: wrap;\n}\n\n.atlas-list-count {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n\n.atlas-active-filters {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-wrap: wrap;\n}\n\n.atlas-filter-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 19px;\n  padding: 0 6px;\n  border: 0.5px solid var(--atlas-brand-line);\n  border-radius: 999px;\n  background: var(--atlas-brand-soft);\n  color: var(--dsw-alias-brand-primary);\n  font-size: 10px;\n  cursor: pointer;\n}\n\n.atlas-filter-clear {\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  cursor: pointer;\n}\n\n.atlas-filter-clear:hover {\n  color: var(--dsw-alias-label-primary);\n  text-decoration: underline;\n}\n\n.atlas-inline-loading {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n\n.atlas-list-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 6px;\n  scrollbar-width: thin;\n  scrollbar-color: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent) transparent;\n}\n\n.atlas-progress {\n  display: block;\n  height: 2px;\n  margin: 0 4px 4px;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, var(--dsw-alias-brand-primary), transparent);\n  background-size: 40% 100%;\n  animation: atlas-progress 1.2s ease-in-out infinite;\n}\n\n@keyframes atlas-progress {\n  from { background-position: -40% 0; }\n  to { background-position: 140% 0; }\n}\n\n.atlas-rows {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.atlas-row {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 4px;\n  border-radius: 10px;\n  border: 0.5px solid transparent;\n  transition: background-color 110ms ease, border-color 110ms ease;\n}\n\n.atlas-row:hover {\n  background: var(--atlas-hover);\n}\n\n.atlas-row[data-selected='true'] {\n  background: var(--atlas-selected);\n  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);\n}\n\n.atlas-row[data-selected='true']::before {\n  content: '';\n  position: absolute;\n  left: -1px;\n  top: 12px;\n  bottom: 12px;\n  width: 2px;\n  border-radius: 2px;\n  background: var(--dsw-alias-brand-primary);\n}\n\n.atlas-row-main {\n  display: flex;\n  align-items: flex-start;\n  gap: 11px;\n  flex: 1;\n  min-width: 0;\n  padding: 9px 4px 9px 10px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.atlas-row-main-static {\n  cursor: default;\n}\n\n.atlas-row-text {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  flex: 1;\n  min-width: 0;\n}\n\n.atlas-row-title-line {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n\n.atlas-row-title {\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.3;\n  overflow-wrap: anywhere;\n}\n\n.atlas-row-desc {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n\n.atlas-row-meta {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  min-width: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.5;\n}\n\n.atlas-row-meta-sep::before {\n  content: '\xB7';\n  margin-right: 7px;\n  opacity: 0.6;\n}\n\n.atlas-row-label {\n  padding: 0 5px;\n  border-radius: 4px;\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 9.5px;\n  line-height: 15px;\n}\n\n.atlas-row-actions {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  padding: 12px 9px 0 0;\n}\n\n.atlas-row-note {\n  max-width: 110px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  line-height: 1.35;\n  text-align: right;\n}\n\n.atlas-row-error {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 4%, transparent);\n}\n\n.atlas-row-skeleton {\n  gap: 11px;\n  padding: 10px;\n  pointer-events: none;\n}\n\n.atlas-skeleton-main {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n  padding-top: 3px;\n}\n\n.atlas-skeleton-block {\n  display: block;\n  border-radius: 6px;\n  background: linear-gradient(90deg, var(--dsw-alias-bg-layer-2) 25%, color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent) 50%, var(--dsw-alias-bg-layer-2) 75%);\n  background-size: 200% 100%;\n  animation: atlas-shimmer 1.4s ease-in-out infinite;\n}\n\n.atlas-skeleton-icon {\n  width: 36px;\n  height: 36px;\n  flex: none;\n  border-radius: 9px;\n}\n\n.atlas-skeleton-title { width: 36%; height: 10px; }\n.atlas-skeleton-line { width: 76%; height: 8px; }\n.atlas-skeleton-short { width: 28%; height: 7px; }\n\n@keyframes atlas-shimmer {\n  from { background-position: 100% 0; }\n  to { background-position: -100% 0; }\n}\n\n.atlas-load-more {\n  display: flex;\n  justify-content: center;\n  padding: 12px 0 8px;\n}\n\n.atlas-groups {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 2px 0;\n}\n\n.atlas-group-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 4px 8px 3px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  font-weight: 650;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n\n.atlas-group-title span {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  font-weight: 500;\n  letter-spacing: 0;\n  opacity: 0.75;\n}\n\n.atlas-list-error {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 14px;\n}\n\n.atlas-mono {\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 10px;\n}\n\n/* ---- primitives ------------------------------------------------------- */\n\n.atlas-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 29px;\n  padding: 0 11px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 120ms ease, border-color 120ms ease, opacity 120ms ease;\n}\n\n.atlas-btn:hover:not(:disabled) {\n  background: var(--dsw-alias-bg-layer-2);\n  border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 20%, transparent);\n}\n\n.atlas-btn:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.atlas-btn-primary {\n  border-color: var(--dsw-alias-brand-primary);\n  background: var(--dsw-alias-brand-primary);\n  color: var(--dsw-alias-label-primary-foreground, #fff);\n}\n\n.atlas-btn-primary:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 88%, var(--dsw-alias-label-primary));\n  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 88%, var(--dsw-alias-label-primary));\n}\n\n.atlas-btn-quiet {\n  border-color: transparent;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-btn-quiet:hover:not(:disabled) {\n  background: var(--dsw-alias-bg-layer-2);\n  border-color: transparent;\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-btn-outline {\n  background: transparent;\n}\n\n.atlas-btn-sm {\n  height: 25px;\n  padding: 0 9px;\n  font-size: 11.5px;\n}\n\n.atlas-btn-block {\n  width: 100%;\n}\n\n.atlas-btn-danger {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent);\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-btn-danger:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent);\n  border-color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-btn-danger-quiet {\n  border-color: transparent;\n  background: transparent;\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-btn-danger-quiet:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);\n  border-color: transparent;\n}\n\n.atlas-icon-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  flex: none;\n  transition: background-color 110ms ease, color 110ms ease;\n}\n\n.atlas-icon-btn:hover:not(:disabled) {\n  background: var(--atlas-hover-strong);\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-icon-btn:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.atlas-icon-btn-danger:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-star {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-star[data-on='true'] {\n  color: var(--dsw-alias-brand-primary);\n}\n\n.atlas-icon {\n  flex: none;\n  border-radius: 9px;\n  object-fit: cover;\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.atlas-icon-fallback {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  border-radius: 9px;\n  border: 0.5px solid var(--atlas-brand-line);\n  background: linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent), color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, transparent));\n  color: var(--dsw-alias-brand-primary);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\n\n.atlas-tag {\n  display: inline-flex;\n  align-items: center;\n  height: 18px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 9.5px;\n  font-weight: 550;\n  line-height: 1;\n  white-space: nowrap;\n}\n\n.atlas-tag[data-tone='success'] {\n  color: var(--dsw-alias-state-success-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 11%, transparent);\n}\n\n.atlas-tag[data-tone='info'] {\n  color: var(--dsw-alias-brand-primary);\n  background: var(--atlas-brand-soft);\n}\n\n.atlas-tag[data-tone='warning'] {\n  color: var(--dsw-alias-state-warn-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 11%, transparent);\n}\n\n.atlas-tag[data-tone='error'] {\n  color: var(--dsw-alias-state-error-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 11%, transparent);\n}\n\n.atlas-switch {\n  position: relative;\n  width: 34px;\n  height: 20px;\n  padding: 0;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-2);\n  cursor: pointer;\n  flex: none;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n\n.atlas-switch[data-on='true'] {\n  border-color: var(--dsw-alias-state-success-primary);\n  background: var(--dsw-alias-state-success-primary);\n}\n\n.atlas-switch:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.atlas-switch-knob {\n  position: absolute;\n  top: 1.5px;\n  left: 1.5px;\n  width: 15px;\n  height: 15px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 22%, transparent);\n  transition: left 140ms cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.atlas-switch[data-on='true'] .atlas-switch-knob {\n  left: 15.5px;\n}\n\n.atlas-spinner {\n  display: inline-block;\n  width: 12px;\n  height: 12px;\n  flex: none;\n  border: 1.5px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);\n  border-top-color: var(--dsw-alias-brand-primary);\n  border-radius: 50%;\n  animation: atlas-spin 700ms linear infinite;\n}\n\n.atlas-spin {\n  animation: atlas-spin 900ms linear infinite;\n}\n\n@keyframes atlas-spin {\n  to { transform: rotate(360deg); }\n}\n\n.atlas-link-btn {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-brand-primary);\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.atlas-link-btn:hover {\n  text-decoration: underline;\n}\n\n.atlas-muted {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n\n.atlas-wrap {\n  overflow-wrap: anywhere;\n}\n\n.atlas-warn-text {\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n/* ---- empty states ----------------------------------------------------- */\n\n.atlas-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 240px;\n  padding: 28px 24px;\n  text-align: center;\n}\n\n.atlas-empty-icon,\n.atlas-empty-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  background: var(--atlas-brand-soft);\n  border: 0.5px solid var(--atlas-brand-line);\n  color: var(--dsw-alias-brand-primary);\n}\n\n.atlas-empty-mark {\n  width: 62px;\n  height: 62px;\n  border-radius: 18px;\n}\n\n.atlas-empty-title {\n  margin: 2px 0 0;\n  font-size: 14px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n}\n\n.atlas-empty-body {\n  max-width: 360px;\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.55;\n}\n\n.atlas-empty-action {\n  margin-top: 4px;\n}\n\n.atlas-empty-buttons {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.atlas-empty-hints {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  margin-top: 12px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  flex-wrap: wrap;\n}\n\n.atlas-empty-hints span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.atlas-backdrop,\n.atlas-inspector-close {\n  display: none;\n}\n\n/* ---- inspector -------------------------------------------------------- */\n\n.atlas-inspector {\n  position: relative;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-layer-1);\n  overflow: hidden;\n}\n\n.atlas-inspector-close {\n  position: absolute;\n  top: 9px;\n  left: 9px;\n  z-index: 2;\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 85%, transparent);\n  backdrop-filter: blur(4px);\n}\n\n.atlas-console-focus {\n  min-height: 100%;\n  outline: none;\n}\n\n.atlas-console-focus:focus {\n  outline: none;\n}\n\n.atlas-inspector-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent) transparent;\n}\n\n.atlas-inspector-body {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 17px 16px 22px;\n}\n\n.atlas-inspector-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  min-height: 100%;\n  padding: 36px 26px;\n  text-align: center;\n}\n\n.atlas-detail-hero {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  min-width: 0;\n}\n\n.atlas-detail-heading {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n\n.atlas-detail-title-line {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n\n.atlas-detail-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  line-height: 1.25;\n  overflow-wrap: anywhere;\n}\n\n.atlas-detail-package {\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 10.5px;\n  overflow-wrap: anywhere;\n}\n\n.atlas-detail-author {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n\n.atlas-detail-author span + span::before {\n  content: '\xB7';\n  margin-right: 8px;\n  opacity: 0.6;\n}\n\n.atlas-detail-star {\n  margin-top: -2px;\n}\n\n.atlas-detail-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n\n.atlas-detail-toggle-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 9px 11px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 9px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n}\n\n.atlas-detail-note {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n.atlas-detail-desc {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12.5px;\n  line-height: 1.6;\n}\n\n.atlas-detail-section {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  padding-top: 2px;\n}\n\n.atlas-detail-section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.atlas-detail-section-title {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  font-weight: 650;\n  letter-spacing: 0.075em;\n  text-transform: uppercase;\n}\n\n.atlas-notice {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  margin: 0;\n  padding: 8px 10px;\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n.atlas-notice svg {\n  margin-top: 1px;\n  flex: none;\n}\n\n.atlas-notice[data-tone='success'] {\n  color: var(--dsw-alias-state-success-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, transparent);\n}\n\n.atlas-error-box {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  padding: 9px 10px;\n  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 38%, transparent);\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);\n  color: var(--dsw-alias-label-primary);\n  font-size: 11.5px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n\n.atlas-error-box svg {\n  margin-top: 1px;\n  flex: none;\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-facts {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 0;\n  margin: 0;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 9px;\n  overflow: hidden;\n}\n\n.atlas-fact {\n  display: grid;\n  grid-template-columns: 88px minmax(0, 1fr);\n  gap: 10px;\n  padding: 7px 10px;\n  border-top: 0.5px solid var(--dsw-alias-border-l1);\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n.atlas-fact:first-child {\n  border-top: 0;\n}\n\n.atlas-fact dt {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-fact dd {\n  margin: 0;\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  overflow-wrap: anywhere;\n}\n\n.atlas-fact code {\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 10px;\n  overflow-wrap: anywhere;\n}\n\n.atlas-fact-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n.atlas-fact-dir {\n  display: inline-block;\n  margin-left: 6px;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-detail-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  color: var(--dsw-alias-brand-primary);\n  text-decoration: none;\n  overflow-wrap: anywhere;\n}\n\n.atlas-detail-link:hover {\n  text-decoration: underline;\n}\n\n.atlas-versions {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.atlas-version-row {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  min-height: 27px;\n  padding: 3px 7px;\n  border-radius: 6px;\n  font-size: 10.5px;\n}\n\n.atlas-version-row:hover {\n  background: var(--atlas-hover);\n}\n\n.atlas-version-id {\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 10.5px;\n  font-weight: 600;\n  margin-right: 2px;\n}\n\n.atlas-version-date {\n  margin-left: auto;\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.atlas-parts {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.atlas-part {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 7px 5px;\n  border-radius: 7px;\n}\n\n.atlas-part:hover {\n  background: var(--atlas-hover);\n}\n\n.atlas-part-dot {\n  width: 6px;\n  height: 6px;\n  margin-top: 5px;\n  flex: none;\n  border-radius: 99px;\n  background: var(--dsw-alias-label-secondary);\n  opacity: 0.4;\n}\n\n.atlas-part-dot[data-on='true'] {\n  background: var(--dsw-alias-state-success-primary);\n  opacity: 1;\n}\n\n.atlas-part-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n\n.atlas-part-title {\n  font-size: 11.5px;\n  font-weight: 550;\n  overflow-wrap: anywhere;\n}\n\n.atlas-part-meta {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n}\n\n.atlas-part-meta code {\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 9.5px;\n  overflow-wrap: anywhere;\n}\n\n.atlas-part-diagnostic {\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 10px;\n  line-height: 1.4;\n}\n\n.atlas-danger {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px;\n  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 26%, transparent);\n  border-radius: 9px;\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 4%, transparent);\n}\n\n.atlas-danger-text {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n.atlas-danger-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 6px;\n}\n\n/* ---- sheets (install / update / sources) ------------------------------ */\n\n.atlas-sheet {\n  padding: 0;\n}\n\n.atlas-sheet-head {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 14px 15px 10px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.atlas-sheet-heading {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n\n.atlas-sheet-eyebrow {\n  color: var(--dsw-alias-brand-primary);\n  font-size: 9.5px;\n  font-weight: 650;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n}\n\n.atlas-sheet-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 650;\n  letter-spacing: -0.015em;\n  line-height: 1.3;\n  overflow-wrap: anywhere;\n}\n\n.atlas-sheet-body {\n  margin: 0;\n  padding: 12px 15px 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.55;\n}\n\n.atlas-sheet-note {\n  margin: 0;\n  padding: 0 15px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  line-height: 1.5;\n}\n\n.atlas-sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 7px;\n  padding: 12px 15px 16px;\n}\n\n.atlas-sheet-facts {\n  margin: 10px 15px 0;\n}\n\n.atlas-sheet > .atlas-notice,\n.atlas-sheet > .atlas-error-box,\n.atlas-sheet > .atlas-builds,\n.atlas-sheet > .atlas-steps,\n.atlas-sheet > .atlas-checkbox,\n.atlas-sheet > .atlas-log,\n.atlas-sheet > .atlas-inline-loading {\n  margin-left: 15px;\n  margin-right: 15px;\n}\n\n.atlas-sheet > .atlas-inline-loading {\n  margin-top: 12px;\n}\n\n.atlas-steps {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  margin: 12px 15px 0;\n  padding: 0;\n  list-style: none;\n}\n\n.atlas-step {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 25px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n\n.atlas-step[data-state='active'] {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 550;\n}\n\n.atlas-step[data-state='done'] {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-step-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  flex: none;\n  border: 1.5px solid var(--dsw-alias-border-l2);\n  border-radius: 99px;\n  color: var(--dsw-alias-label-primary-foreground, #fff);\n}\n\n.atlas-step[data-state='active'] .atlas-step-mark {\n  border-color: var(--dsw-alias-brand-primary);\n  background: var(--dsw-alias-brand-primary);\n}\n\n.atlas-step[data-state='done'] .atlas-step-mark {\n  border-color: var(--dsw-alias-state-success-primary);\n  background: var(--dsw-alias-state-success-primary);\n}\n\n.atlas-step-meta {\n  margin-left: auto;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 9.5px;\n}\n\n.atlas-spec-input {\n  width: calc(100% - 30px);\n  height: 32px;\n  margin: 10px 15px 0;\n  padding: 0 10px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 11px;\n  outline: none;\n}\n\n.atlas-spec-input:focus {\n  border-color: var(--atlas-brand-line);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.atlas-builds {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 10px;\n}\n\n.atlas-builds .atlas-notice {\n  margin: 0;\n}\n\n.atlas-builds .atlas-btn {\n  align-self: flex-start;\n}\n\n.atlas-sheet > .atlas-checkbox {\n  margin-top: 10px;\n}\n\n.atlas-checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--dsw-alias-label-primary);\n  font-size: 11.5px;\n  cursor: pointer;\n  user-select: none;\n}\n\n.atlas-checkbox input {\n  position: absolute;\n  opacity: 0;\n  width: 1px;\n  height: 1px;\n}\n\n.atlas-checkbox-box {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 16px;\n  flex: none;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 5px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary-foreground, #fff);\n}\n\n.atlas-checkbox input:checked + .atlas-checkbox-box {\n  border-color: var(--dsw-alias-brand-primary);\n  background: var(--dsw-alias-brand-primary);\n}\n\n.atlas-checkbox input:focus-visible + .atlas-checkbox-box {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: 2px;\n}\n\n.atlas-log {\n  margin-top: 4px;\n}\n\n.atlas-log-pre {\n  max-height: 180px;\n  margin: 7px 0 0;\n  padding: 9px 10px;\n  overflow: auto;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 9.5px;\n  line-height: 1.5;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n/* ---- status bar ------------------------------------------------------- */\n\n.atlas-statusbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex: none;\n  min-height: 20px;\n  padding: 0 3px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n}\n\n.atlas-status-left,\n.atlas-status-right {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n}\n\n.atlas-status-right {\n  justify-content: flex-end;\n}\n\n.atlas-status-sep {\n  opacity: 0.5;\n}\n\n.atlas-status-source {\n  max-width: 180px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.atlas-status-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 99px;\n  background: var(--dsw-alias-state-success-primary);\n  opacity: 0.7;\n}\n\n/* ---- overlays --------------------------------------------------------- */\n\n.atlas-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 2000;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding: max(64px, calc(var(--dsh-frame-top-clearance, 0px) + 44px)) 18px 24px;\n  background: color-mix(in srgb, var(--dsw-alias-bg-base) 52%, transparent);\n  backdrop-filter: blur(5px);\n  animation: atlas-overlay-in 120ms ease-out;\n}\n\n@keyframes atlas-overlay-in {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n.atlas-palette {\n  width: min(620px, 100%);\n  max-height: min(70vh, 560px);\n  display: flex;\n  flex-direction: column;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1));\n  box-shadow: 0 24px 70px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);\n  overflow: hidden;\n  animation: atlas-palette-in 150ms cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n@keyframes atlas-palette-in {\n  from { opacity: 0; transform: translateY(-6px) scale(0.985); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}\n\n.atlas-palette-head {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 11px 12px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n  flex: none;\n}\n\n.atlas-palette-search-icon {\n  color: var(--dsw-alias-label-secondary);\n  flex: none;\n}\n\n.atlas-palette-input {\n  flex: 1;\n  min-width: 0;\n  height: 26px;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13.5px;\n  outline: none;\n}\n\n.atlas-palette-input::placeholder {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-palette-results {\n  flex: 1;\n  min-height: 80px;\n  overflow-y: auto;\n  padding: 6px;\n  scrollbar-width: thin;\n  scrollbar-color: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent) transparent;\n}\n\n.atlas-palette-group {\n  padding: 3px 0 5px;\n}\n\n.atlas-palette-group-title {\n  margin: 3px 8px 4px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 9.5px;\n  font-weight: 650;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n}\n\n.atlas-palette-group ul {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.atlas-palette-row {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  min-height: 38px;\n  padding: 5px 8px;\n  border-radius: 8px;\n  cursor: pointer;\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-palette-row[data-active='true'] {\n  background: var(--atlas-selected);\n}\n\n.atlas-palette-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-palette-text {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  flex: 1;\n}\n\n.atlas-palette-title {\n  font-size: 12px;\n  font-weight: 550;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.atlas-palette-subtitle {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.atlas-palette-badge {\n  flex: none;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 9.5px;\n}\n\n.atlas-palette-empty {\n  margin: 0;\n  padding: 28px 16px;\n  text-align: center;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n}\n\n.atlas-palette-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 7px 12px;\n  border-top: 0.5px solid var(--dsw-alias-border-l1);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 9.5px;\n  flex: none;\n}\n\n.atlas-palette-brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--dsw-alias-brand-primary);\n}\n\n.atlas-sources {\n  width: min(560px, 100%);\n  max-height: min(78vh, 640px);\n  display: flex;\n  flex-direction: column;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1));\n  box-shadow: 0 24px 70px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);\n  overflow: auto;\n  animation: atlas-palette-in 150ms cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.atlas-sources-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 9px;\n  padding: 12px 15px 4px;\n}\n\n.atlas-source-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  margin: 8px 0 0;\n  padding: 0 9px;\n  list-style: none;\n}\n\n.atlas-source-row {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 3px;\n  border-radius: 8px;\n}\n\n.atlas-source-row:hover,\n.atlas-source-row[data-active='true'] {\n  background: var(--atlas-hover);\n}\n\n.atlas-source-row[data-active='true'] {\n  background: var(--atlas-selected);\n}\n\n.atlas-source-row-main {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  padding: 5px 6px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.atlas-source-radio {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 14px;\n  height: 14px;\n  flex: none;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 99px;\n  color: var(--dsw-alias-label-primary-foreground, #fff);\n}\n\n.atlas-source-radio[data-on='true'] {\n  border-color: var(--dsw-alias-brand-primary);\n  background: var(--dsw-alias-brand-primary);\n}\n\n.atlas-source-row-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n\n.atlas-source-row-active {\n  margin-left: 6px;\n  padding: 0 5px;\n  border-radius: 4px;\n  background: var(--atlas-brand-soft);\n  color: var(--dsw-alias-brand-primary);\n  font-size: 9px;\n  font-weight: 600;\n  line-height: 15px;\n  white-space: nowrap;\n}\n\n.atlas-source-remove-confirm {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: none;\n}\n\n.atlas-source-row-title {\n  font-size: 11.5px;\n  font-weight: 600;\n}\n\n.atlas-source-row-url {\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 9.5px;\n  overflow-wrap: anywhere;\n}\n\n.atlas-source-row-error {\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 10px;\n}\n\n.atlas-source-wait {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 15px 0;\n}\n\n.atlas-source-wait .atlas-sheet-note {\n  padding: 0;\n}\n\n.atlas-source-form {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 15px 0;\n}\n\n.atlas-source-form .atlas-spec-input {\n  width: auto;\n  flex: 1;\n  margin: 0;\n}\n\n.atlas-form-error {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  margin: 7px 15px 0;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 10.5px;\n}\n\n.atlas-sources > .atlas-sheet-note {\n  padding-top: 9px;\n  padding-bottom: 13px;\n}\n\n/* ---- toast ------------------------------------------------------------ */\n\n.atlas-toast-layer {\n  position: fixed;\n  right: 22px;\n  bottom: 20px;\n  z-index: 2100;\n  pointer-events: none;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n}\n\n.atlas-toast {\n  pointer-events: auto;\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  width: min(340px, calc(100vw - 44px));\n  padding: 10px 11px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 11px;\n  background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1));\n  box-shadow: 0 14px 40px color-mix(in srgb, var(--dsw-alias-label-primary) 20%, transparent), 0 2px 6px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  animation: atlas-toast-in 180ms cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n@keyframes atlas-toast-in {\n  from { opacity: 0; transform: translateY(7px) scale(0.98); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}\n\n.atlas-toast-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  flex: none;\n  border-radius: 7px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-toast[data-tone='success'] .atlas-toast-icon {\n  color: var(--dsw-alias-state-success-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 11%, transparent);\n}\n\n.atlas-toast[data-tone='error'] .atlas-toast-icon {\n  color: var(--dsw-alias-state-error-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 11%, transparent);\n}\n\n.atlas-toast[data-tone='progress'] .atlas-toast-icon {\n  color: var(--dsw-alias-brand-primary);\n  background: var(--atlas-brand-soft);\n}\n\n.atlas-toast-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n\n.atlas-toast-title {\n  font-size: 11.5px;\n  font-weight: 600;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n\n.atlas-toast-detail {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n\n.atlas-toast-controls {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: none;\n}\n\n.atlas-toast-action {\n  padding: 2px 6px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--dsw-alias-brand-primary);\n  font-size: 10.5px;\n  font-weight: 550;\n  cursor: pointer;\n}\n\n.atlas-toast-action:hover {\n  background: var(--atlas-brand-soft);\n}\n\n.atlas-toast-close {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 20px;\n  height: 20px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n\n.atlas-toast-close:hover {\n  background: var(--atlas-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.atlas-sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n/* ---- markdown --------------------------------------------------------- */\n\n.atlas-md {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  line-height: 1.6;\n  overflow-wrap: anywhere;\n}\n\n.atlas-md-h {\n  margin: 8px 0 0;\n  color: var(--dsw-alias-label-primary);\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  line-height: 1.35;\n}\n\n.atlas-md-h1 { font-size: 15px; }\n.atlas-md-h2 { font-size: 13.5px; }\n.atlas-md-h3 { font-size: 12.5px; }\n.atlas-md-h4,\n.atlas-md-h5,\n.atlas-md-h6 { font-size: 12px; }\n\n.atlas-md-p {\n  margin: 0;\n}\n\n.atlas-md-list {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  margin: 0;\n  padding-left: 17px;\n}\n\n.atlas-md-list li {\n  padding-left: 1px;\n}\n\n.atlas-md-task {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  list-style: none;\n  margin-left: -15px;\n}\n\n.atlas-md-checkbox {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 13px;\n  height: 13px;\n  margin-top: 3px;\n  flex: none;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 3px;\n  color: var(--dsw-alias-label-primary-foreground, #fff);\n  font-size: 8px;\n  line-height: 1;\n}\n\n.atlas-md-checkbox-on {\n  border-color: var(--dsw-alias-brand-primary);\n  background: var(--dsw-alias-brand-primary);\n}\n\n.atlas-md-code {\n  padding: 1px 4px;\n  border-radius: 4px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 10px;\n}\n\n.atlas-md-pre {\n  margin: 2px 0;\n  padding: 9px 10px;\n  overflow-x: auto;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.atlas-md-pre code {\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--ds-font-family-code, ui-monospace, Menlo, Consolas, monospace);\n  font-size: 9.5px;\n  line-height: 1.55;\n  white-space: pre;\n}\n\n.atlas-md-table-wrap {\n  overflow-x: auto;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 8px;\n}\n\n.atlas-md-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 10.5px;\n}\n\n.atlas-md-table th,\n.atlas-md-table td {\n  padding: 5px 7px;\n  border-top: 0.5px solid var(--dsw-alias-border-l1);\n  border-left: 0.5px solid var(--dsw-alias-border-l1);\n  text-align: left;\n  vertical-align: top;\n}\n\n.atlas-md-table th:first-child,\n.atlas-md-table td:first-child {\n  border-left: 0;\n}\n\n.atlas-md-table thead th {\n  border-top: 0;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n}\n\n.atlas-md-quote {\n  margin: 2px 0;\n  padding: 6px 10px;\n  border-left: 2px solid var(--atlas-brand-line);\n  background: var(--dsw-alias-bg-layer-2);\n  border-radius: 0 6px 6px 0;\n}\n\n.atlas-md-hr {\n  width: 100%;\n  margin: 4px 0;\n  border: 0;\n  border-top: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.atlas-md-link {\n  color: var(--dsw-alias-brand-primary);\n  text-decoration: none;\n}\n\n.atlas-md-link:hover {\n  text-decoration: underline;\n}\n\n.atlas-md-link-plain {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.atlas-md-muted {\n  color: var(--dsw-alias-label-secondary);\n  font-style: italic;\n  opacity: 0.8;\n}\n\n.atlas-md-image {\n  display: block;\n  max-width: 100%;\n  height: auto;\n  border-radius: 8px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.atlas-md strong {\n  color: var(--dsw-alias-label-primary);\n}\n\n/* ---- responsive ------------------------------------------------------- */\n\n@media (max-width: 1360px) {\n  .atlas-root {\n    --atlas-rail: 194px;\n    --atlas-inspector: 330px;\n  }\n}\n\n@media (max-width: 1140px) {\n  .atlas-workspace {\n    grid-template-columns: 184px minmax(0, 1fr);\n  }\n\n  .atlas-inspector {\n    position: absolute;\n    inset: 0 0 0 auto;\n    z-index: 6;\n    width: min(400px, 92%);\n    display: none;\n    box-shadow: -18px 0 50px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);\n  }\n\n  .atlas-root[data-inspector-open='true'] .atlas-inspector {\n    display: flex;\n  }\n\n  .atlas-root[data-inspector-open='true'] .atlas-backdrop,\n  .atlas-root[data-rail-open='true'] .atlas-backdrop {\n    display: block;\n  }\n\n  .atlas-inspector-close {\n    display: inline-flex;\n  }\n\n  .atlas-inspector-body {\n    padding-top: 44px;\n  }\n\n  .atlas-sheet .atlas-sheet-head {\n    padding-top: 44px;\n  }\n}\n\n@media (max-width: 880px) {\n  .atlas-workspace {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .atlas-rail {\n    position: absolute;\n    inset: 0 auto 0 0;\n    z-index: 7;\n    width: 254px;\n    display: none;\n    box-shadow: 18px 0 50px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);\n  }\n\n  .atlas-root[data-rail-open='true'] .atlas-rail {\n    display: flex;\n  }\n\n  .atlas-filter-btn {\n    display: inline-flex !important;\n  }\n\n  .atlas-quickfind-label,\n  .atlas-add-label,\n  .atlas-brand-subtitle {\n    display: none;\n  }\n\n  .atlas-quickfind {\n    width: 30px;\n    padding: 0 !important;\n    justify-content: center;\n  }\n\n  .atlas-quickfind .atlas-kbd {\n    display: none;\n  }\n\n  .atlas-status-right .atlas-status-source,\n  .atlas-status-right span:not(:last-child) {\n    display: none;\n  }\n}\n\n@media (max-width: 620px) {\n  .atlas-root {\n    padding-left: 12px;\n    padding-right: 12px;\n  }\n\n  .atlas-topbar {\n    flex-wrap: wrap;\n    gap: 8px;\n  }\n\n  .atlas-brand {\n    flex: 1;\n  }\n\n  .atlas-lenses {\n    order: 3;\n    width: 100%;\n    justify-content: space-between;\n  }\n\n  .atlas-lens {\n    flex: 1;\n    justify-content: center;\n    padding: 0 7px;\n  }\n\n  .atlas-top-actions {\n    margin-left: 0;\n  }\n\n  .atlas-list-tools {\n    flex-wrap: wrap;\n  }\n\n  .atlas-segmented {\n    width: 100%;\n    justify-content: space-between;\n  }\n\n  .atlas-segmented-item {\n    flex: 1;\n  }\n\n  .atlas-row-actions .atlas-star {\n    display: none;\n  }\n\n  .atlas-statusbar {\n    font-size: 10px;\n  }\n\n  .atlas-status-left .atlas-status-sep,\n  .atlas-status-left span:nth-child(n + 3) {\n    display: none;\n  }\n\n  .atlas-toast-layer {\n    right: 12px;\n    left: 12px;\n    bottom: 12px;\n    align-items: stretch;\n  }\n\n  .atlas-toast {\n    width: auto;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .atlas-root *,\n  .atlas-overlay *,\n  .atlas-toast-layer * {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n\n@media (pointer: coarse) {\n  .atlas-search-input,\n  .atlas-spec-input,\n  .atlas-palette-input {\n    font-size: 16px;\n  }\n}\n\n\n/* Detail-page entry under the plugin's long description. Lives on the Plugins\n   page, so it uses only theme tokens and the plugin's own button class. */\n.atlas-open-workbench {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 12px 14px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.atlas-open-workbench-text {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n\n.atlas-open-workbench-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.atlas-open-workbench-body {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n\n.atlas-open-workbench .atlas-btn {\n  flex: none;\n}\n\n@media (max-width: 640px) {\n  .atlas-open-workbench {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n\n/* ---- crash fallback and diagnostics ---------------------------------- */\n\n.atlas-status-diagnostics {\n  padding: 0 2px;\n  border: 0;\n  background: none;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 10.5px;\n  cursor: pointer;\n}\n\n.atlas-status-diagnostics:hover {\n  color: var(--dsw-alias-label-primary);\n  text-decoration: underline;\n}\n\n.atlas-crash {\n  display: flex;\n  flex: 1;\n  align-items: center;\n  justify-content: center;\n  padding: 32px;\n}\n\n.atlas-crash-card {\n  width: min(640px, 100%);\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 20px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: 0 18px 50px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);\n}\n\n.atlas-crash-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 9px;\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-crash-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 16px;\n  font-weight: 600;\n}\n\n.atlas-crash-body {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.6;\n}\n\n.atlas-crash-stack {\n  max-height: 180px;\n  margin: 0;\n  padding: 9px 10px;\n  overflow: auto;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 7px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-secondary);\n  font: 10.5px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n\n.atlas-crash-actions {\n  display: flex;\n  gap: 8px;\n}\n\n.atlas-crash-meta {\n  margin: 2px 0 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n}\n\n.atlas-diagnostics {\n  width: min(760px, 100%);\n  max-height: min(82vh, 760px);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1));\n  box-shadow: 0 24px 70px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);\n  animation: atlas-palette-in 150ms cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.atlas-diagnostics-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 14px 16px 10px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.atlas-diagnostics-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.atlas-diagnostics-note {\n  margin: 3px 0 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n\n.atlas-diagnostics-body {\n  padding: 12px 16px;\n  overflow: auto;\n}\n\n.atlas-diagnostics-grid {\n  display: grid;\n  grid-template-columns: 92px minmax(0, 1fr);\n  gap: 5px 12px;\n  margin: 0 0 12px;\n  font-size: 11.5px;\n}\n\n.atlas-diagnostics-grid dt {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.atlas-diagnostics-value {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  overflow-wrap: anywhere;\n}\n\n.atlas-diagnostics-pre {\n  max-height: 240px;\n  margin: 0;\n  padding: 9px 10px;\n  overflow: auto;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 7px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-secondary);\n  font: 10.5px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n\n.atlas-diagnostics-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  padding: 10px 16px 14px;\n  border-top: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n@media (max-width: 640px) {\n  .atlas-diagnostics-grid {\n    grid-template-columns: 1fr;\n    gap: 2px 0;\n  }\n\n  .atlas-diagnostics-grid dt {\n    margin-top: 6px;\n  }\n\n  .atlas-diagnostics-actions {\n    flex-wrap: wrap;\n  }\n}\n\n/* ---- health / operations --------------------------------------------- */\n\n.atlas-health {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 4px 0 18px;\n}\n\n.atlas-health-summary {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 8px;\n}\n\n.atlas-health-card {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  padding: 10px 12px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.atlas-health-value {\n  color: var(--dsw-alias-label-primary);\n  font-size: 20px;\n  font-weight: 650;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n\n.atlas-health-label {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  line-height: 1.3;\n}\n\n.atlas-health-card[data-tone='success'] .atlas-health-value {\n  color: var(--dsw-alias-state-success-primary);\n}\n\n.atlas-health-card[data-tone='error'] .atlas-health-value {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-health-card[data-tone='warning'] .atlas-health-value {\n  color: var(--dsw-alias-state-warning-primary);\n}\n\n.atlas-health-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n\n.atlas-health-rows {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.atlas-health-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 8px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.atlas-health-row:last-child {\n  border-bottom: 0;\n}\n\n.atlas-health-row[data-selected='true'] {\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.atlas-health-main {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  padding: 0;\n  border: 0;\n  background: none;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.atlas-health-text {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n\n.atlas-health-title-line {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.atlas-health-title {\n  color: var(--dsw-alias-label-primary);\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.atlas-health-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 7px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10.5px;\n}\n\n.atlas-health-issues {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n  margin-top: 2px;\n}\n\n.atlas-health-issue {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  padding: 1px 6px;\n  border-radius: 5px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n}\n\n.atlas-health-issue[data-kind='error'],\n.atlas-health-issue[data-kind='missing'] {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-health-issue[data-kind='update'] {\n  background: color-mix(in srgb, var(--dsw-alias-state-warning-primary) 12%, transparent);\n  color: var(--dsw-alias-state-warning-primary);\n}\n\n.atlas-health-issue[data-kind='update-error'] {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-health-detail {\n  max-width: 220px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  opacity: 0.85;\n}\n\n.atlas-health-actions {\n  flex: none;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 6px;\n}\n\n@media (max-width: 880px) {\n  .atlas-health-summary {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  .atlas-health-row {\n    flex-wrap: wrap;\n    align-items: flex-start;\n  }\n\n  .atlas-health-actions {\n    width: 100%;\n    justify-content: flex-start;\n    padding-left: 38px;\n  }\n}\n\n/* ---- restart confirmation -------------------------------------------- */\n\n.atlas-confirm {\n  width: min(440px, 100%);\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 18px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1));\n  box-shadow: 0 24px 70px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);\n  animation: atlas-palette-in 150ms cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.atlas-confirm-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.atlas-confirm-body {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n\n.atlas-confirm-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 4px;\n}\n\n/* ---- batch update ----------------------------------------------------- */\n\n.atlas-updates-toolbar {\n  display: flex;\n  justify-content: flex-end;\n  padding: 0 0 8px;\n}\n\n.atlas-bulk {\n  width: min(500px, 100%);\n}\n\n.atlas-bulk-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);\n  color: var(--dsw-alias-brand-primary);\n}\n\n.atlas-bulk-current {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.atlas-bulk-step {\n  padding: 1px 6px;\n  border-radius: 5px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10px;\n}\n\n.atlas-bulk-failures {\n  padding: 8px 10px;\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);\n}\n\n.atlas-bulk-failures h3 {\n  margin: 0 0 4px;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11px;\n  font-weight: 600;\n}\n\n.atlas-bulk-failures ul {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n\n.atlas-bulk-failures li {\n  display: flex;\n  gap: 7px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  overflow-wrap: anywhere;\n}\n\n/* ---- row-level diagnostics ------------------------------------------- */\n\n.atlas-health-hint {\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 9.5px;\n  line-height: 1.3;\n}\n\n.atlas-health-rowid {\n  padding: 0 3px;\n  border-radius: 3px;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);\n  font: 9.5px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;\n}\n\n.atlas-health-issue[data-kind='row-failed'] {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.atlas-part[data-failed='true'] {\n  border-radius: 7px;\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);\n}\n\n.atlas-part-title {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n";

// src/client/ui.jsx
var import_react8 = require("react");

// src/client/icons.jsx
var import_jsx_runtime = require("react/jsx-runtime");
function Svg({ size = 16, children, className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.4",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      "aria-hidden": "true",
      focusable: "false",
      ...rest,
      children
    }
  );
}
function IconSearch(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "7", cy: "7", r: "4.2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m10.2 10.2 3 3" })
  ] });
}
function IconPlus(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 3.2v9.6M3.2 8h9.6" }) });
}
function IconRefresh(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.1 7.2A5.2 5.2 0 1 0 12.4 10" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.2 3.6v3.7H9.5" })
  ] });
}
function IconClose(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m4.2 4.2 7.6 7.6M11.8 4.2l-7.6 7.6" }) });
}
function IconChevronDown(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m4.2 6.2 3.8 3.8 3.8-3.8" }) });
}
function IconChevronLeft(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.8 4.2 6 8l3.8 3.8" }) });
}
function IconCheck(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m3.6 8.4 2.8 2.8 6-6.4" }) });
}
function IconAlert(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2.8 14 13H2L8 2.8Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 6.4v3.1M8 11.4h.01" })
  ] });
}
function IconInfo(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8", cy: "8", r: "5.8" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 7.2v3.4M8 5.3h.01" })
  ] });
}
function IconDownload(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2.8v6.6M5.4 7l2.6 2.6L10.6 7" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.4 11.4v1.2h9.2v-1.2" })
  ] });
}
function IconTrash(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.2 4.6h9.6M6 4.6V3.2h4v1.4M4.6 4.6l.6 8.2h5.6l.6-8.2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.6 7v3.4M9.4 7v3.4" })
  ] });
}
function IconExternal(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.4 3.2h3.4v3.4M12.8 3.2 7.6 8.4" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11.4 9.2v3.2H3.6V4.6h3.2" })
  ] });
}
function IconSliders(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 4.6h10M3 8h10M3 11.4h10" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "6", cy: "4.6", r: "1.5", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "10", cy: "8", r: "1.5", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "5.2", cy: "11.4", r: "1.5", fill: "currentColor", stroke: "none" })
  ] });
}
function IconStar({ filled = false, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "path",
    {
      d: "m8 2.3 1.7 3.5 3.8.55-2.75 2.68.65 3.8L8 11.05 4.6 12.83l.65-3.8L2.5 6.35l3.8-.55L8 2.3Z",
      fill: filled ? "currentColor" : "none"
    }
  ) });
}
function IconGrid(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.6", y: "2.6", width: "4.4", height: "4.4", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "9", y: "2.6", width: "4.4", height: "4.4", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.6", y: "9", width: "4.4", height: "4.4", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "9", y: "9", width: "4.4", height: "4.4", rx: "1" })
  ] });
}
function IconCommand(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 2.8a1.7 1.7 0 1 1-1.7 1.7V11a1.7 1.7 0 1 0 1.7 1.7h4A1.7 1.7 0 1 0 11.7 11V4.5A1.7 1.7 0 1 0 10 2.8H6Z" }) });
}
function IconPackage(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m8 2.4 5 2.6v6L8 13.6 3 11V5l5-2.6Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 5l5 2.6L13 5M8 7.6v6" })
  ] });
}
function AtlasGlyph({ size = 18, active = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 36 36",
      fill: "none",
      "aria-hidden": "true",
      focusable: "false",
      className: "atlas-glyph",
      "data-active": active ? "true" : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M25.78 25.78A11 11 0 1 0 10.22 10.22",
            stroke: "currentColor",
            strokeWidth: active ? 1.9 : 1.7,
            strokeLinecap: "round",
            opacity: active ? 1 : 0.82
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M18 10.9 20.2 15.8 25.1 18 20.2 20.2 18 25.1 15.8 20.2 10.9 18 15.8 15.8Z",
            fill: "currentColor",
            opacity: active ? 1 : 0.82
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "27.2", cy: "8.8", r: "2", fill: active ? "var(--dsw-alias-brand-primary, #4F6EF7)" : "currentColor", opacity: active ? 1 : 0.45 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8.5", cy: "25.6", r: "1.3", fill: "currentColor", opacity: active ? 0.8 : 0.35 })
      ]
    }
  );
}
function AtlasMark({ size = 28 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 36 36", fill: "none", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M25.78 25.78A11 11 0 1 0 10.22 10.22", stroke: "var(--dsw-alias-brand-primary, #4F6EF7)", strokeWidth: "1.7", strokeLinecap: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 10.9 20.2 15.8 25.1 18 20.2 20.2 18 25.1 15.8 20.2 10.9 18 15.8 15.8Z", fill: "var(--dsw-alias-brand-primary, #4F6EF7)" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "27.2", cy: "8.8", r: "2", fill: "var(--dsw-alias-brand-primary, #4F6EF7)", opacity: ".45" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8.5", cy: "25.6", r: "1.3", fill: "var(--dsw-alias-brand-primary, #4F6EF7)", opacity: ".45" })
  ] });
}

// src/client/inspector.jsx
var import_react3 = require("react");

// src/client/common.jsx
var import_react = require("react");

// src/client/helpers.js
function entryTitle(entry, resolveText) {
  if (entry === void 0) return "";
  return entry.title === void 0 ? entry.name : resolveText(entry.title);
}
function entryDescription(entry, resolveText) {
  if (entry === void 0 || entry.description === void 0) return "";
  return resolveText(entry.description);
}
function bundleTitle(bundle, resolveText) {
  if (bundle === void 0) return "";
  return bundle.meta?.title === void 0 ? bundle.name : resolveText(bundle.meta.title);
}
function bundleDescription(bundle, resolveText) {
  if (bundle === void 0) return "";
  if (bundle.meta?.description !== void 0) return resolveText(bundle.meta.description);
  return bundle.description ?? "";
}
function isListableBundle(bundle) {
  if (bundle === void 0 || bundle === null) return false;
  if (bundle.installed || bundle.removable || bundle.optional === true) return true;
  return bundle.enabled && bundle.availability === "profile";
}
function bundleStatus(bundle) {
  if (bundle.error !== void 0) return "error";
  if (bundle.installed && bundle.enabled) return "active";
  if (bundle.installed) return "inactive";
  if (bundle.availability === "installation") return "available";
  return bundle.enabled ? "active" : "inactive";
}
function statusLabelKey(status) {
  switch (status) {
    case "active":
      return "active";
    case "available":
      return "available";
    case "error":
      return "failed";
    default:
      return "inactive";
  }
}
function rowPhaseKey(phase) {
  switch (phase) {
    case "active":
      return "rowPhaseActive";
    case "failed":
      return "rowPhaseFailed";
    case "pending":
      return "rowPhasePending";
    case "loading":
      return "rowPhaseLoading";
    case "unloading":
      return "rowPhaseUnloading";
    default:
      return "rowPhaseIdle";
  }
}
function presentedVersion(entry) {
  if (entry === void 0) return void 0;
  const version = entry.defaultVersion ?? entry.versions[0]?.version;
  return entry.versions.find((item) => item.version === version) ?? entry.versions[0];
}
function versionCompatible(version) {
  return version?.compatibility?.compatible === true || version?.compatibility?.exempted === true;
}
function updateCandidate(entry) {
  if (entry === void 0) return void 0;
  const compatible = entry.versions.filter((version) => version.update === true && versionCompatible(version));
  const presented = presentedVersion(entry);
  if (presented !== void 0 && compatible.some((version) => version.version === presented.version)) {
    return compatible.find((version) => version.version === presented.version);
  }
  return compatible.find((version) => !version.prerelease) ?? compatible[0];
}
function isPrerelease(version) {
  return typeof version === "string" && version.split("+")[0]?.includes("-") === true;
}
function formatDate(timestampSeconds, language, style = "medium") {
  if (typeof timestampSeconds !== "number" || !Number.isFinite(timestampSeconds)) return "";
  try {
    return new Intl.DateTimeFormat(language, { dateStyle: style }).format(new Date(timestampSeconds * 1e3));
  } catch {
    return "";
  }
}
function formatIsoDate(value, language, style = "medium") {
  if (typeof value !== "string" || value === "") return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  try {
    return new Intl.DateTimeFormat(language, { dateStyle: style }).format(date);
  } catch {
    return value;
  }
}
function formatRelative(timestamp, language) {
  if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) return "";
  const diff = timestamp - Date.now();
  const absolute = Math.abs(diff);
  const units = [
    ["year", 365 * 24 * 60 * 60 * 1e3],
    ["month", 30 * 24 * 60 * 60 * 1e3],
    ["day", 24 * 60 * 60 * 1e3],
    ["hour", 60 * 60 * 1e3],
    ["minute", 60 * 1e3],
    ["second", 1e3]
  ];
  try {
    const formatter = new Intl.RelativeTimeFormat(language, { numeric: "auto" });
    for (const [unit, size] of units) {
      if (absolute >= size || unit === "second") {
        return formatter.format(Math.round(diff / size), unit);
      }
    }
  } catch {
  }
  return "";
}
function fuzzyScore(query, text) {
  const needle = String(query ?? "").trim().toLowerCase();
  const haystack = String(text ?? "").toLowerCase();
  if (needle === "") return 0;
  if (haystack === "") return -1;
  if (haystack === needle) return 400;
  if (haystack.startsWith(needle)) return 300 - Math.min(40, haystack.length - needle.length);
  const at = haystack.indexOf(needle);
  if (at >= 0) return 220 - Math.min(80, at);
  let cursor = 0;
  let score = 0;
  let streak = 0;
  for (const char of needle) {
    if (char === " ") {
      streak = 0;
      continue;
    }
    const found = haystack.indexOf(char, cursor);
    if (found < 0) return -1;
    streak = found === cursor ? streak + 1 : 0;
    score += 8 + streak * 3 - Math.min(6, found - cursor);
    cursor = found + 1;
  }
  return Math.max(1, score);
}
function indexLabel(index, resolveText) {
  if (index === void 0 || index === null) return "";
  if (index.title !== void 0) return resolveText(index.title);
  try {
    return new URL(index.url).hostname;
  } catch {
    return index.url ?? "";
  }
}
function entryHaystack(entry, resolveText) {
  const keywords = entry.metadata?.keywords ?? [];
  return [
    entry.name,
    entry.title === void 0 ? "" : resolveText(entry.title),
    entry.description === void 0 ? "" : resolveText(entry.description),
    entry.author ?? "",
    ...keywords
  ].join(" ");
}
function bundleHaystack(bundle, resolveText) {
  return [
    bundle.name,
    bundle.meta?.title === void 0 ? "" : resolveText(bundle.meta.title),
    bundle.meta?.description === void 0 ? "" : resolveText(bundle.meta.description),
    bundle.description ?? "",
    ...(bundle.rows ?? []).map((row) => row.moduleName)
  ].join(" ");
}
function initials(title) {
  const text = String(title ?? "").trim();
  if (text === "") return "\xB7";
  const words = text.split(/[\s._/-]+/u).filter(Boolean);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return text.slice(0, 2).toUpperCase();
}
function truncate(text, max) {
  const value = String(text ?? "");
  if (value.length <= max) return value;
  return `${value.slice(0, Math.max(0, max - 1)).trimEnd()}\u2026`;
}
function detailErrorKey(failure) {
  switch (failure?.code) {
    case "plugin-market/detail-unavailable": {
      const reason = failure?.details?.reason;
      if (reason === "too-large") return "detailTooLarge";
      if (reason === "network") return "detailNetwork";
      if (reason === "denied") return "detailDenied";
      if (reason === "git-unavailable") return "detailGitUnavailable";
      if (reason === "invalid") return "detailInvalid";
      return "detailFailed";
    }
    case "plugin-manager/detail-unavailable":
      return "detailFailed";
    default:
      return "detailFailed";
  }
}
function modifierKey(t) {
  try {
    const platform = typeof navigator === "undefined" ? "" : navigator.platform ?? "";
    return /mac|iphone|ipad|ipod/iu.test(platform) ? t("kbdMod") : t("kbdCtrl");
  } catch {
    return t("kbdMod");
  }
}
function safeExternalUrl(value) {
  if (typeof value !== "string") return void 0;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : void 0;
  } catch {
    return void 0;
  }
}
function bundleHealth(bundle, update, plugins = []) {
  const issues = [];
  if (bundle.error !== void 0) {
    issues.push({ kind: "error", detail: bundle.error.diagnostic ?? bundle.error.code });
  }
  if (bundle.installed && bundle.availability === "missing") {
    issues.push({ kind: "missing" });
  }
  if (bundle.installed && !bundle.enabled && !bundle.official && bundle.readOnlyReason === void 0) {
    issues.push({ kind: "disabled" });
  }
  if (update?.status === "listed") {
    issues.push({ kind: "update", candidate: update.candidate });
  }
  if (update?.status === "error") {
    issues.push({ kind: "update-error", detail: update.failure?.message });
  }
  for (const row of bundle.rows ?? []) {
    if (row.entryId === void 0) continue;
    const info = plugins.find((entry) => entry.entryId === row.entryId);
    const failed = info?.fiberPhase === "failed" || info?.diagnostic !== void 0;
    if (failed !== true) continue;
    issues.push({
      kind: "row-failed",
      rowId: row.rowId,
      entryId: row.entryId,
      detail: info?.diagnostic ?? (info?.fiberPhase === "failed" ? "fiber failed" : void 0)
    });
  }
  return issues;
}
function healthEntries(profile, updates) {
  return profile.bundles.filter(isListableBundle).map((bundle) => ({ bundle, issues: bundleHealth(bundle, updates.items[bundle.name], profile.plugins) })).filter((entry) => entry.issues.length > 0);
}
function healthCounts(profile, updates) {
  const listable = profile.bundles.filter(isListableBundle);
  const entries = healthEntries(profile, updates);
  return {
    attention: entries.length,
    active: listable.filter((bundle) => bundleStatus(bundle) === "active").length,
    disabled: listable.filter((bundle) => bundle.installed && !bundle.enabled && !bundle.official && bundle.readOnlyReason === void 0).length,
    problems: entries.filter((entry) => entry.issues.some((issue) => issue.kind === "error" || issue.kind === "missing" || issue.kind === "update-error" || issue.kind === "row-failed")).length,
    rowProblems: entries.reduce((sum, entry) => sum + entry.issues.filter((issue) => issue.kind === "row-failed").length, 0),
    updates: listable.filter((bundle) => updates.items[bundle.name]?.status === "listed").length
  };
}

// src/client/common.jsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Tag({ tone = "neutral", children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-tag", "data-tone": tone, children });
}
function PluginIcon({ src, title, size = 36 }) {
  const [failed, setFailed] = (0, import_react.useState)(void 0);
  (0, import_react.useEffect)(() => {
    setFailed(void 0);
  }, [src]);
  if (src === void 0 || src === null || src === "" || failed === src) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-icon-fallback", style: { width: size, height: size }, "aria-hidden": "true", children: initials(title) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "img",
    {
      className: "atlas-icon",
      src,
      width: size,
      height: size,
      alt: "",
      loading: "lazy",
      decoding: "async",
      referrerPolicy: "no-referrer",
      onError: () => {
        setFailed(src);
      }
    }
  );
}
function Switch({ checked, disabled, label, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": checked,
      "aria-label": label,
      className: "atlas-switch",
      "data-on": checked ? "true" : void 0,
      disabled,
      onClick: () => {
        onChange(!checked);
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-switch-knob", "aria-hidden": "true" })
    }
  );
}

// src/client/markdown.jsx
var import_react2 = __toESM(require("react"), 1);
var h = import_react2.default.createElement;
var MAX_MARKDOWN = 8e4;
var MAX_DEPTH = 4;
function safeHref(raw) {
  const value = String(raw ?? "").trim();
  return /^(?:https?:|mailto:)/iu.test(value) ? value : void 0;
}
function safeImage(raw, resolveImage) {
  const value = String(raw ?? "").trim();
  if (/^(?:https?:)/iu.test(value)) return value;
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/iu.test(value)) return void 0;
  try {
    return resolveImage?.(value);
  } catch {
    return void 0;
  }
}
function imageNode(src, alt, key) {
  return h("img", {
    key,
    className: "atlas-md-image",
    src,
    alt,
    loading: "lazy",
    decoding: "async",
    referrerPolicy: "no-referrer"
  });
}
var INLINE = /(!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\))|(\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\))|(`([^`]+)`)|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(~~([^~]+)~~)|(\*([^*]+)\*)|(_([^_]+)_)/gu;
function parseInline(text, options = {}, depth = 0) {
  if (typeof text !== "string") text = String(text ?? "");
  if (depth > MAX_DEPTH) return [text];
  const safeOptions = options ?? {};
  const nodes = [];
  let last = 0;
  let index = 0;
  const pattern = new RegExp(INLINE.source, "gu");
  for (; ; ) {
    const match = pattern.exec(text);
    if (match === null) break;
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `i${depth}-${index++}`;
    if (match[1] !== void 0) {
      const src = safeImage(match[3], safeOptions.resolveImage);
      const alt = match[2] ?? "";
      nodes.push(src === void 0 ? h("span", { key, className: "atlas-md-muted" }, alt) : imageNode(src, alt, key));
    } else if (match[4] !== void 0) {
      const href = safeHref(match[7]);
      const label = match[6] ?? "";
      if (href === void 0) nodes.push(h("span", { key, className: "atlas-md-link-plain" }, label));
      else {
        nodes.push(h("a", {
          key,
          className: "atlas-md-link",
          href,
          target: "_blank",
          rel: "noopener noreferrer"
        }, ...parseInline(label, options, depth + 1)));
      }
    } else if (match[8] !== void 0) {
      nodes.push(h("code", { key, className: "atlas-md-code" }, match[9]));
    } else if (match[10] !== void 0) {
      nodes.push(h("strong", { key }, ...parseInline(match[11] ?? "", options, depth + 1)));
    } else if (match[12] !== void 0) {
      nodes.push(h("strong", { key }, ...parseInline(match[13] ?? "", options, depth + 1)));
    } else if (match[14] !== void 0) {
      nodes.push(h("del", { key }, ...parseInline(match[15] ?? "", options, depth + 1)));
    } else if (match[16] !== void 0) {
      nodes.push(h("em", { key }, ...parseInline(match[17] ?? "", options, depth + 1)));
    } else if (match[18] !== void 0) {
      nodes.push(h("em", { key }, ...parseInline(match[19] ?? "", options, depth + 1)));
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
function isBlockStart(line) {
  const trimmed = line.trimStart();
  return trimmed === "" || /^#{1,6}\s+/u.test(trimmed) || /^(?:```|~~~)/u.test(trimmed) || /^>/u.test(trimmed) || /^(?:[-*+]|\d+[.)])\s+/u.test(trimmed) || /^(?:---+|\*\*\*+|___+)\s*$/u.test(trimmed) || /^\|.*\|\s*$/u.test(trimmed);
}
function splitRow(line) {
  let text = line.trim();
  if (text.startsWith("|")) text = text.slice(1);
  if (text.endsWith("|")) text = text.slice(0, -1);
  return text.split("|").map((cell) => cell.trim());
}
function isSeparatorRow(line) {
  const cells = splitRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/u.test(cell));
}
function alignments(line) {
  return splitRow(line).map((cell) => {
    const left = cell.startsWith(":");
    const right = cell.endsWith(":");
    if (left && right) return "center";
    if (right) return "right";
    return left ? "left" : void 0;
  });
}
function renderTable(lines, start, options, keyBase) {
  const header = splitRow(lines[start]);
  const aligns = alignments(lines[start + 1]);
  let end = start + 2;
  const rows = [];
  while (end < lines.length && lines[end].includes("|") && lines[end].trim() !== "") {
    rows.push(splitRow(lines[end]));
    end += 1;
  }
  const children = [
    h("thead", { key: "head" }, h("tr", null, ...header.map((cell, index) => h("th", {
      key: `th-${index}`,
      style: aligns[index] === void 0 ? void 0 : { textAlign: aligns[index] }
    }, ...parseInline(cell, options)))))
  ];
  if (rows.length > 0) {
    children.push(h("tbody", { key: "body" }, ...rows.map((row, rowIndex) => h("tr", { key: `tr-${rowIndex}` }, ...row.map((cell, cellIndex) => h("td", {
      key: `td-${cellIndex}`,
      style: aligns[cellIndex] === void 0 ? void 0 : { textAlign: aligns[cellIndex] }
    }, ...parseInline(cell, options)))))));
  }
  return { node: h("div", { key: keyBase, className: "atlas-md-table-wrap" }, h("table", { className: "atlas-md-table" }, ...children)), next: end };
}
function renderList(lines, start, options, keyBase) {
  const ordered = /^\s*\d+[.)]\s+/u.test(lines[start]);
  const items = [];
  let end = start;
  let item = null;
  while (end < lines.length) {
    const line = lines[end];
    if (line.trim() === "") break;
    const match = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/u.exec(line);
    if (match !== null) {
      if (item !== null) items.push(item);
      item = match[1];
      end += 1;
      continue;
    }
    if (/^\s{2,}\S/u.test(line) && item !== null) {
      item = `${item} ${line.trim()}`;
      end += 1;
      continue;
    }
    break;
  }
  if (item !== null) items.push(item);
  const list = h(ordered ? "ol" : "ul", { key: keyBase, className: "atlas-md-list" }, ...items.map((value, index) => {
    const task = /^\[( |x|X)\]\s+(.*)$/u.exec(value);
    if (task !== null) {
      return h("li", { key: `li-${index}`, className: "atlas-md-task" }, h("span", {
        className: task[1].trim() === "" ? "atlas-md-checkbox" : "atlas-md-checkbox atlas-md-checkbox-on",
        "aria-hidden": "true"
      }, task[1].trim() === "" ? "" : "\u2713"), h("span", null, ...parseInline(task[2] ?? "", options)));
    }
    return h("li", { key: `li-${index}` }, ...parseInline(value ?? "", options));
  }));
  return { node: list, next: end };
}
function renderBlocks(markdown, options, depth = 0, keyBase = "b") {
  const lines = String(markdown ?? "").replace(/\r\n?/gu, "\n").split("\n");
  if (depth > MAX_DEPTH) return [h("p", { key: keyBase, className: "atlas-md-p" }, ...parseInline(lines.join(" "), options))];
  const nodes = [];
  let index = 0;
  let seq = 0;
  const key = () => `${keyBase}-${seq++}`;
  while (index < lines.length) {
    const line = lines[index];
    if (line.trim() === "") {
      index += 1;
      continue;
    }
    if (/^\s*<!--/u.test(line)) {
      let end = index;
      while (end < lines.length && !lines[end].includes("-->")) end += 1;
      index = Math.min(lines.length, end + 1);
      continue;
    }
    const fence = /^\s*(```|~~~)\s*(.*)$/u.exec(line);
    if (fence !== null) {
      const marker = fence[1];
      const language = fence[2].trim();
      const body = [];
      index += 1;
      while (index < lines.length && !new RegExp(`^\\s*${marker}\\s*$`, "u").test(lines[index])) {
        body.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      nodes.push(h("pre", {
        key: key(),
        className: "atlas-md-pre",
        "data-language": language === "" ? void 0 : language
      }, h("code", null, body.join("\n"))));
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/u.exec(line.trimStart());
    if (heading !== null) {
      const level = Math.min(6, heading[1].length);
      nodes.push(h(`h${level}`, { key: key(), className: `atlas-md-h atlas-md-h${level}` }, ...parseInline(heading[2], options)));
      index += 1;
      continue;
    }
    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/u.test(line)) {
      nodes.push(h("hr", { key: key(), className: "atlas-md-hr" }));
      index += 1;
      continue;
    }
    if (/^\s*>/u.test(line)) {
      const quote = [];
      while (index < lines.length && /^\s*>/u.test(lines[index])) {
        quote.push(lines[index].replace(/^\s*>\s?/u, ""));
        index += 1;
      }
      nodes.push(h(
        "blockquote",
        { key: key(), className: "atlas-md-quote" },
        ...renderBlocks(quote.join("\n"), options, depth + 1, key())
      ));
      continue;
    }
    if (line.includes("|") && index + 1 < lines.length && isSeparatorRow(lines[index + 1])) {
      const table = renderTable(lines, index, options, key());
      nodes.push(table.node);
      index = table.next;
      continue;
    }
    if (/^\s*(?:[-*+]|\d+[.)])\s+/u.test(line)) {
      const list = renderList(lines, index, options, key());
      nodes.push(list.node);
      index = list.next;
      continue;
    }
    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim() !== "" && !isBlockStart(lines[index])) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    nodes.push(h("p", { key: key(), className: "atlas-md-p" }, ...parseInline(paragraph.join(" "), options)));
  }
  return nodes;
}
function AtlasMarkdown({ markdown, resolveImage, truncatedLabel }) {
  const nodes = (0, import_react2.useMemo)(() => {
    const text = String(markdown ?? "");
    const truncated = text.length > MAX_MARKDOWN;
    const body = renderBlocks(truncated ? text.slice(0, MAX_MARKDOWN) : text, { resolveImage });
    if (truncated) body.push(h("p", { key: "truncated", className: "atlas-md-muted" }, truncatedLabel));
    return body;
  }, [markdown, resolveImage, truncatedLabel]);
  return h("div", { className: "atlas-md" }, ...nodes);
}

// src/client/meta.js
var PLUGIN_ID = "dsh-plugin-atlas";
var VERSION = "1.0.8";
var MARKET_BUNDLE = "@deepseek-ai/dsh-experimental-plugin-market-bundle";

// src/client/store.js
var PANEL_ID = "atlas";
var DEFAULT_COMMUNITY_INDEX = "https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json";
var PREFS_KEY = "dsh-plugin-atlas:v1";
var PAGE_SIZE = 40;
var DETAIL_CACHE_LIMIT = 36;
var LOG_LIMIT = 6e4;
var SEARCH_DELAY_MS = 260;
var INITIAL = Object.freeze({
  booted: false,
  lens: "discover",
  sources: { status: "idle", indexes: [], selected: null, error: null, saving: false, enabling: false },
  listing: null,
  queryDraft: "",
  filterText: "",
  sort: "recommended",
  category: null,
  labels: [],
  profile: { status: "idle", bundles: [], plugins: [], error: null },
  selected: null,
  details: {},
  install: null,
  installOpen: false,
  update: null,
  updates: { status: "idle", items: {}, checkedAt: null, error: null, checkedCount: 0 },
  paletteOpen: false,
  sourcesOpen: false,
  inspectorOpen: false,
  railOpen: false,
  toast: null,
  busy: {},
  bulk: null,
  preferences: { favorites: [], recent: [] },
  lastReadAt: null
});
function readStrings(value, limit) {
  if (!Array.isArray(value)) return [];
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const item of value) {
    if (typeof item !== "string" || item === "" || seen.has(item)) continue;
    seen.add(item);
    out.push(item);
    if (out.length >= limit) break;
  }
  return out;
}
function readPrefs() {
  try {
    const raw = globalThis.localStorage?.getItem(PREFS_KEY);
    const parsed = raw === null || raw === void 0 ? {} : JSON.parse(raw);
    return {
      favorites: readStrings(parsed?.favorites, 80),
      recent: readStrings(parsed?.recent, 8),
      source: typeof parsed?.source === "string" ? parsed.source : null
    };
  } catch {
    return { favorites: [], recent: [], source: null };
  }
}
function persistPrefs(preferences, source) {
  try {
    globalThis.localStorage?.setItem(PREFS_KEY, JSON.stringify({
      favorites: preferences.favorites,
      recent: preferences.recent,
      source: source ?? null
    }));
  } catch {
  }
}
function requestId() {
  try {
    if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
    const bytes = new Uint8Array(16);
    globalThis.crypto.getRandomValues(bytes);
    bytes[6] = bytes[6] & 15 | 64;
    bytes[8] = bytes[8] & 63 | 128;
    const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  } catch {
    return `atlas-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
function failureOf(error) {
  return {
    code: typeof error?.code === "string" ? error.code : "unknown",
    message: typeof error?.message === "string" ? error.message : String(error ?? ""),
    details: error?.details
  };
}
function isHttpUrl(text) {
  try {
    const url = new URL(text);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
function remoteSort(sort, text) {
  if (sort === "newest") return { kind: "published", direction: "desc" };
  return text === "" ? { kind: "index" } : { kind: "relevance" };
}
function detailKey(kind, name, version, language) {
  return [kind, name, version ?? "", language].join("\0");
}
var AtlasController = class {
  constructor(ctx) {
    this.ctx = ctx;
    this.state = { ...INITIAL, preferences: { favorites: [], recent: [] } };
    this.listeners = /* @__PURE__ */ new Set();
    const prefs = readPrefs();
    this.preferences = { favorites: prefs.favorites, recent: prefs.recent };
    this.preferredSource = prefs.source;
    this.state = { ...this.state, preferences: { ...this.preferences } };
    this.epochs = { sources: 0, listing: 0, profile: 0, detail: 0, updates: 0 };
    this.detailSeq = /* @__PURE__ */ new Map();
    this.disposed = false;
    this.searchTimer = null;
    this.profileTimer = null;
    this.listingTimer = null;
    this.installSeq = 0;
    this.updateSeq = 0;
    this.logBuffer = "";
    this.logTimer = null;
    this.panelActive = true;
    this.pendingSelect = null;
    this.failedListing = null;
    this.booted = false;
    this.bootPromise = null;
  }
  // ---- store plumbing ----------------------------------------------------
  getSnapshot = () => this.state;
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  emit() {
    for (const listener of [...this.listeners]) {
      try {
        listener();
      } catch (error) {
        console.error("[plugin-atlas] subscriber crashed:", error);
      }
    }
  }
  patch(next) {
    this.state = { ...this.state, ...next };
    this.emit();
  }
  patchSources(next) {
    this.patch({ sources: { ...this.state.sources, ...next } });
  }
  patchProfile(next) {
    this.patch({ profile: { ...this.state.profile, ...next } });
  }
  patchInstall(next) {
    if (this.state.install === null) return;
    this.patch({ install: { ...this.state.install, ...next } });
  }
  patchUpdate(next) {
    if (this.state.update === null) return;
    this.patch({ update: { ...this.state.update, ...next } });
  }
  patchUpdates(next) {
    this.patch({ updates: { ...this.state.updates, ...next } });
  }
  patchListing(next) {
    if (this.state.listing === null) return;
    this.patch({ listing: { ...this.state.listing, ...next } });
  }
  /** Track whether the Atlas main panel is the visible one. */
  setPanelActive(active) {
    this.panelActive = active === true;
  }
  /** True after the plugin context was disposed; late answers do nothing. */
  gone() {
    return this.disposed;
  }
  dispose() {
    this.disposed = true;
    if (this.searchTimer !== null) clearTimeout(this.searchTimer);
    if (this.profileTimer !== null) clearTimeout(this.profileTimer);
    if (this.listingTimer !== null) clearTimeout(this.listingTimer);
    if (this.logTimer !== null) clearTimeout(this.logTimer);
    this.logBuffer = "";
    this.listeners.clear();
  }
  // ---- public entry points ----------------------------------------------
  /** Turn a rejected Remote promise into the same result union callers expect. */
  async callRemote(operation) {
    try {
      return await operation();
    } catch (error) {
      return { ok: false, error };
    }
  }
  /** One remote service, or undefined when the optional peer is absent. */
  service(name) {
    try {
      return this.ctx.remote?.[name];
    } catch {
      return void 0;
    }
  }
  hasMarket() {
    return Boolean(this.service("pluginMarket"));
  }
  marketService() {
    return this.service("pluginMarket");
  }
  /** A safe, copyable snapshot for the diagnostics dialog. */
  diagnostics() {
    let pluginManager = false;
    try {
      pluginManager = Boolean(this.ctx.remote?.pluginManager);
    } catch {
      pluginManager = false;
    }
    let panelActive = null;
    try {
      panelActive = this.ctx.layout?.panelInfo?.getSnapshot?.().activePanelId ?? null;
    } catch {
      panelActive = null;
    }
    const listing = this.state.listing;
    return {
      plugin: PLUGIN_ID,
      version: VERSION,
      panelActive,
      locale: this.language(),
      booted: this.booted,
      window: typeof window === "undefined" ? null : { href: window.location.href, width: window.innerWidth, height: window.innerHeight },
      userAgent: typeof navigator === "undefined" ? null : navigator.userAgent,
      services: { pluginManager, pluginMarket: this.hasMarket() },
      sources: {
        status: this.state.sources.status,
        selected: this.state.sources.selected,
        count: this.state.sources.indexes.length,
        enabling: this.state.sources.enabling,
        error: this.state.sources.error
      },
      profile: {
        status: this.state.profile.status,
        bundles: this.state.profile.bundles.length,
        plugins: this.state.profile.plugins.length,
        error: this.state.profile.error
      },
      listing: listing === null ? null : {
        url: listing.url,
        status: listing.status,
        entries: listing.entries.length,
        failure: listing.failure
      },
      details: Object.keys(this.state.details).length,
      updates: { status: this.state.updates.status, checkedAt: this.state.updates.checkedAt },
      install: this.state.install?.phase ?? null,
      logTail: this.logBuffer.slice(-2e3)
    };
  }
  /** Enable the official market bundle and wait briefly for its Remote to appear. */
  /** A plain-text snapshot for support; the UI copies it. */
  healthReport() {
    const counts = healthCounts(this.state.profile, this.state.updates);
    const entries = healthEntries(this.state.profile, this.state.updates);
    const lines = [
      "Plugin Atlas health report",
      `v${VERSION} \xB7 ${(/* @__PURE__ */ new Date()).toISOString()}`,
      `profile: ${this.state.profile.status} \xB7 services: manager=${this.service("pluginManager") ? "yes" : "no"} market=${this.hasMarket() ? "yes" : "no"}`,
      `sources: ${this.state.sources.status} \xB7 ${this.state.sources.selected ?? "none"}`,
      `active ${counts.active} \xB7 disabled ${counts.disabled} \xB7 problems ${counts.problems} \xB7 row problems ${counts.rowProblems} \xB7 updates ${counts.updates}`
    ];
    for (const { bundle, issues } of entries) {
      lines.push("", `${bundleTitle(bundle, (text) => this.resolveText(text))} (${bundle.name})${bundle.version === void 0 ? "" : ` v${bundle.version}`}`);
      for (const issue of issues) {
        const suffix = issue.detail === void 0 ? "" : `: ${issue.detail}`;
        const candidate = issue.candidate === void 0 ? "" : ` -> ${issue.candidate.version}`;
        const row = issue.rowId === void 0 ? "" : ` [${issue.rowId}]`;
        lines.push(`  - ${issue.kind}${row}${suffix}${candidate}`);
      }
    }
    return lines.join("\n");
  }
  /** Enable every disabled, non-official, manageable bundle in one pass. */
  async enableDisabledUserBundles() {
    if (this.state.bulk !== null || this.state.update !== null || this.installActive()) return;
    const targets = this.state.profile.bundles.filter((bundle) => bundle.installed && !bundle.enabled && !bundle.official && bundle.readOnlyReason === void 0);
    if (targets.length === 0) return;
    const total = targets.length;
    this.patch({ bulk: { kind: "enable", total, done: 0, failed: 0 } });
    let done = 0;
    let failed = 0;
    for (const target of targets) {
      const answer = await this.callRemote(() => this.ctx.remote.pluginManager.setBundleEnabled(target.name, true));
      if (!answer.ok || answer.value?.application === "failed" || answer.value?.application === "cancelled") failed += 1;
      done += 1;
      if (this.gone()) return;
      this.patch({ bulk: { kind: "enable", total, done, failed } });
    }
    this.patch({ bulk: null });
    await this.loadProfile();
    this.refreshListingSoon();
    if (failed > 0) this.toast("error", "toastBulkEnableFailed", { done: done - failed, failed });
    else this.toast("success", "toastBulkEnabled", { count: done });
  }
  async enableMarket() {
    if (this.state.sources.enabling) return;
    if (this.hasMarket()) {
      await this.loadSources();
      return;
    }
    const manager = this.service("pluginManager");
    if (!manager) {
      this.patchSources({ error: { kind: "service", message: "pluginManager is not available" } });
      return;
    }
    this.patchSources({ enabling: true, error: null });
    const answer = await this.callRemote(() => manager.setBundleEnabled(MARKET_BUNDLE, true));
    if (this.gone()) return;
    if (!answer.ok) {
      this.patchSources({ enabling: false, error: { kind: "service", message: failureOf(answer.error).message } });
      return;
    }
    for (let attempt = 0; attempt < 20; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (this.gone()) return;
      if (this.hasMarket()) {
        this.patchSources({ enabling: false, status: "idle", error: null });
        await this.loadSources();
        return;
      }
    }
    this.patchSources({ enabling: false, status: "unavailable", error: { kind: "restart", message: "" } });
  }
  /** Load the workspace once; repeated calls share one boot. */
  boot() {
    if (this.booted || this.disposed) return;
    this.booted = true;
    this.patch({ booted: true, preferences: { ...this.preferences } });
    void this.loadSources();
    void this.loadProfile();
  }
  /** Read the current language from the locale service. */
  language() {
    try {
      return this.ctx.locale.getLocale().active;
    } catch {
      return "en";
    }
  }
  resolveText(text) {
    try {
      return this.ctx.locale.resolveText(text);
    } catch {
      return typeof text === "string" ? text : text?.en ?? "";
    }
  }
  entry(name) {
    return this.state.listing?.entries.find((item) => item.name === name);
  }
  bundle(name) {
    return this.state.profile.bundles.find((item) => item.name === name);
  }
  plugin(entryId) {
    return this.state.profile.plugins.find((item) => item.entryId === entryId);
  }
  selectedEntity() {
    const selected = this.state.selected;
    if (selected === null) return null;
    if (selected.kind === "market") {
      const entry = this.entry(selected.name);
      return entry === void 0 ? { kind: "market", name: selected.name, missing: true } : { kind: "market", entry };
    }
    const bundle = this.bundle(selected.name);
    return bundle === void 0 ? { kind: "installed", name: selected.name, missing: true } : { kind: "installed", bundle };
  }
  // ---- sources -----------------------------------------------------------
  async loadSources(select) {
    const run = ++this.epochs.sources;
    const market = this.marketService();
    if (!market) {
      this.patchSources({ status: "unavailable", indexes: [], selected: null, error: null, saving: false });
      this.patch({ listing: null, lastReadAt: null });
      return;
    }
    if (this.state.sources.status === "idle") this.patchSources({ status: "loading", error: null });
    const answer = await this.callRemote(() => market.listIndexes());
    if (this.gone() || run !== this.epochs.sources) return;
    if (!answer.ok) {
      this.patchSources({ status: "error", error: failureOf(answer.error) });
      return;
    }
    const indexes = Array.isArray(answer.value) ? answer.value : [];
    const current = this.state.sources.selected;
    const wanted = select ?? current ?? this.preferredSource;
    const selected = indexes.some((index) => index.url === wanted) ? wanted : indexes[0]?.url ?? null;
    this.preferredSource = selected;
    persistPrefs(this.preferences, selected);
    this.patchSources({ status: "ready", indexes, selected, error: null });
    if (selected === null) {
      this.patch({ listing: null, lastReadAt: null });
      return;
    }
    if (this.state.listing?.url === selected && this.state.listing.status === "ready") return;
    await this.loadListing(selected, this.query(), true);
  }
  async addSource(url) {
    if (!this.hasMarket()) {
      this.patchSources({ error: { kind: "service", message: "pluginMarket is not available" } });
      return;
    }
    if (this.state.sources.status !== "ready" || this.state.sources.saving) return;
    const trimmed = String(url ?? "").trim();
    if (!isHttpUrl(trimmed)) {
      this.patchSources({ error: { kind: "invalid", message: trimmed } });
      return;
    }
    if (this.state.sources.indexes.some((index) => index.url === trimmed)) {
      this.patchSources({ error: { kind: "duplicate", message: trimmed } });
      return;
    }
    this.patchSources({ saving: true, error: null });
    const urls = [...this.state.sources.indexes.map((index) => index.url), trimmed];
    const answer = await this.callRemote(() => this.marketService().setIndexes(urls));
    if (this.gone()) return;
    if (!answer.ok) {
      this.patchSources({ saving: false, error: this.sourceFailure(answer.error) });
      return;
    }
    await this.loadSources(trimmed);
    if (!this.gone()) this.patchSources({ saving: false });
  }
  async removeSource(url) {
    if (!this.hasMarket()) {
      this.patchSources({ error: { kind: "service", message: "pluginMarket is not available" } });
      return;
    }
    if (this.state.sources.status !== "ready" || this.state.sources.saving) return;
    this.patchSources({ saving: true, error: null });
    const urls = this.state.sources.indexes.map((index) => index.url).filter((item) => item !== url);
    const answer = await this.callRemote(() => this.marketService().setIndexes(urls));
    if (this.gone()) return;
    if (!answer.ok) {
      this.patchSources({ saving: false, error: this.sourceFailure(answer.error) });
      return;
    }
    if (this.state.sources.selected === url) this.preferredSource = null;
    await this.loadSources();
    if (!this.gone()) this.patchSources({ saving: false });
  }
  addCommunitySource() {
    return this.addSource(DEFAULT_COMMUNITY_INDEX);
  }
  sourceFailure(error) {
    const failure = failureOf(error);
    if (failure.code === "plugin-market/invalid-index-url") {
      return { kind: failure.details?.reason === "duplicate" ? "duplicate" : "invalid", message: failure.message };
    }
    if (failure.code === "plugin-market/settings-unavailable") return { kind: "unavailable", message: failure.message };
    return { kind: "failed", message: failure.message };
  }
  selectSource(url) {
    if (this.state.sources.status !== "ready" || this.state.sources.saving || url === this.state.sources.selected) return;
    this.preferredSource = url;
    persistPrefs(this.preferences, url);
    this.patchSources({ selected: url });
    this.patch({ listing: null, lastReadAt: null });
    void this.loadListing(url, this.query(), true);
  }
  // ---- catalog -----------------------------------------------------------
  query() {
    return {
      text: this.state.queryDraft.trim(),
      category: this.state.category,
      labels: [...this.state.labels],
      sort: this.state.sort
    };
  }
  setQueryText(text) {
    this.patch({ queryDraft: text });
    if (this.searchTimer !== null) clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.searchTimer = null;
      this.search({ text });
    }, SEARCH_DELAY_MS);
  }
  search(patch) {
    if (this.searchTimer !== null) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    const current = this.query();
    const next = {
      text: patch.text === void 0 ? current.text : String(patch.text).trim(),
      category: patch.category === void 0 ? current.category : patch.category,
      labels: patch.labels === void 0 ? current.labels : patch.labels,
      sort: patch.sort === void 0 ? current.sort : patch.sort
    };
    this.patch({
      queryDraft: patch.text === void 0 ? this.state.queryDraft : String(patch.text),
      category: next.category,
      labels: next.labels,
      sort: next.sort
    });
    const url = this.state.sources.selected;
    if (url === null) return;
    void this.loadListing(url, next, false);
  }
  clearSearch() {
    if (this.searchTimer !== null) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    this.patch({ queryDraft: "" });
    const url = this.state.sources.selected;
    if (url === null) return;
    void this.loadListing(url, { text: "", category: this.state.category, labels: [...this.state.labels], sort: this.state.sort }, false);
  }
  setCategory(category) {
    this.search({ category });
  }
  toggleLabel(id) {
    const labels = this.state.labels.includes(id) ? this.state.labels.filter((item) => item !== id) : [...this.state.labels, id];
    this.search({ labels });
  }
  setSort(sort) {
    this.search({ sort });
  }
  setFilterText(text) {
    this.patch({ filterText: text });
  }
  clearFilters() {
    this.patch({ queryDraft: "", filterText: "", category: null, labels: [] });
    const url = this.state.sources.selected;
    if (url !== null) void this.loadListing(url, { text: "", category: null, labels: [], sort: this.state.sort }, false);
  }
  async loadListing(url, query, refresh) {
    const run = ++this.epochs.listing;
    const market = this.marketService();
    if (!market) return;
    const previous = this.state.listing?.url === url ? this.state.listing : null;
    this.patch({
      listing: {
        url,
        query,
        entries: previous?.entries ?? [],
        total: previous?.total ?? 0,
        nextOffset: previous?.nextOffset ?? null,
        metadata: previous?.metadata ?? null,
        fetchedAt: previous?.fetchedAt ?? null,
        status: previous === null || previous.entries.length === 0 ? "loading" : "ready",
        failure: null
      }
    });
    if (previous !== null && previous.entries.length > 0) this.patchListing({ status: "loading" });
    const answer = await this.callRemote(() => market.search(url, {
      ...query.text === "" ? {} : { text: query.text },
      ...query.category === null ? {} : { category: query.category },
      ...query.labels.length === 0 ? {} : { labels: query.labels },
      sort: remoteSort(query.sort, query.text),
      offset: 0,
      limit: PAGE_SIZE,
      ...refresh ? { refresh: true } : {}
    }));
    if (this.gone() || run !== this.epochs.listing) return;
    if (!answer.ok) {
      this.failedListing = () => {
        void this.loadListing(url, query, refresh);
      };
      this.patchListing({ status: "error", failure: failureOf(answer.error) });
      return;
    }
    const value = answer.value;
    this.failedListing = null;
    this.patch({
      lastReadAt: Date.now(),
      listing: {
        url,
        query,
        title: value.title,
        description: value.description,
        entries: value.entries,
        total: value.total,
        nextOffset: value.nextOffset,
        metadata: value.metadata,
        fetchedAt: value.fetchedAt,
        status: "ready",
        failure: null
      }
    });
    this.annotateSources(value);
    if (this.pendingSelect !== null) {
      const name = this.pendingSelect;
      this.pendingSelect = null;
      if (value.entries.some((item) => item.name === name)) this.select("market", name);
    }
  }
  async loadMore() {
    const listing = this.state.listing;
    if (listing === null || listing.nextOffset === null) return;
    const market = this.marketService();
    if (!market) return;
    if (listing.status !== "ready" && listing.status !== "error") return;
    if (listing.failure !== null) return;
    const run = this.epochs.listing;
    this.patchListing({ status: "more", failure: null });
    const answer = await this.callRemote(() => market.search(listing.url, {
      ...listing.query.text === "" ? {} : { text: listing.query.text },
      ...listing.query.category === null ? {} : { category: listing.query.category },
      ...listing.query.labels.length === 0 ? {} : { labels: listing.query.labels },
      sort: remoteSort(listing.query.sort, listing.query.text),
      offset: listing.entries.length,
      limit: PAGE_SIZE,
      ...listing.fetchedAt === null ? {} : { fetchedAt: listing.fetchedAt }
    }));
    if (this.gone() || run !== this.epochs.listing) return;
    if (!answer.ok) {
      this.failedListing = () => {
        this.patchListing({ status: "ready", failure: null });
        void this.loadMore();
      };
      this.patchListing({ status: "error", failure: failureOf(answer.error) });
      return;
    }
    const value = answer.value;
    if (listing.fetchedAt !== null && value.fetchedAt !== listing.fetchedAt) {
      await this.loadListing(listing.url, listing.query, false);
      return;
    }
    const seen = new Set(listing.entries.map((item) => item.name));
    const appended = value.entries.filter((item) => !seen.has(item.name));
    this.patchListing({
      entries: [...listing.entries, ...appended],
      total: value.total,
      nextOffset: value.nextOffset,
      fetchedAt: value.fetchedAt,
      status: "ready",
      failure: null
    });
  }
  annotateSources(value) {
    this.patch({
      sources: {
        ...this.state.sources,
        indexes: this.state.sources.indexes.map((index) => {
          if (index.url !== value.url) return index;
          return {
            ...index,
            title: value.title,
            ...value.description === void 0 ? {} : { description: value.description }
          };
        })
      }
    });
  }
  refreshMarket() {
    const url = this.state.sources.selected;
    if (url === null) {
      void this.loadSources();
      return;
    }
    void this.loadListing(url, this.query(), true);
  }
  /** The Host committed a new source list; reselect if needed and re-read the index. */
  async sourcesChanged() {
    await this.loadSources();
    if (this.state.sources.selected !== null) this.refreshMarket();
  }
  retryListing() {
    if (this.failedListing !== null) {
      const retry = this.failedListing;
      this.failedListing = null;
      retry();
      return;
    }
    this.refreshMarket();
  }
  // ---- profile -----------------------------------------------------------
  async loadProfile() {
    const run = ++this.epochs.profile;
    if (this.state.profile.status === "idle") this.patchProfile({ status: "loading", error: null });
    let bundles, plugins;
    try {
      const result = await Promise.all([
        this.ctx.remote.pluginManager.listBundles(),
        this.ctx.remote.pluginManager.listPlugins()
      ]);
      bundles = result[0];
      plugins = result[1];
    } catch (error) {
      this.patchProfile({ status: "error", error: failureOf(error) });
      return;
    }
    if (this.gone() || run !== this.epochs.profile) return;
    if (!bundles.ok) {
      this.patchProfile({ status: "error", error: failureOf(bundles.error) });
      return;
    }
    if (!plugins.ok) {
      this.patchProfile({ status: "error", error: failureOf(plugins.error) });
      return;
    }
    this.patchProfile({
      status: "ready",
      bundles: Array.isArray(bundles.value) ? bundles.value : [],
      plugins: Array.isArray(plugins.value) ? plugins.value : [],
      error: null
    });
    if (this.state.selected !== null && this.state.selected.kind === "installed") {
      if (this.bundle(this.state.selected.name) === void 0) this.patch({ selected: null, inspectorOpen: false });
    }
  }
  /** Refresh after a Host change, coalescing bursts from one operation. */
  profileChanged() {
    if (this.profileTimer !== null) clearTimeout(this.profileTimer);
    this.profileTimer = setTimeout(() => {
      this.profileTimer = null;
      void this.loadProfile();
      this.refreshListingSoon();
    }, 180);
    this.patchUpdates({ status: "idle", items: {}, error: null });
  }
  refreshListingSoon() {
    if (this.listingTimer !== null) clearTimeout(this.listingTimer);
    this.listingTimer = setTimeout(() => {
      this.listingTimer = null;
      const listing = this.state.listing;
      if (listing === null) return;
      void this.loadListing(listing.url, listing.query, false);
    }, 260);
  }
  async setBundleEnabled(name, enabled) {
    if (this.state.bulk?.kind === "update" && this.state.bulk.finished !== true) return;
    if (this.state.busy[name]) return;
    this.patch({ busy: { ...this.state.busy, [name]: "toggle" } });
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.setBundleEnabled(name, enabled));
    if (this.gone()) return;
    const busy = { ...this.state.busy };
    delete busy[name];
    this.patch({ busy });
    this.applyBundleChange(answer, name, enabled ? "toastEnabled" : "toastDisabled");
    await this.loadProfile();
    this.refreshListingSoon();
  }
  clearBundleBusy(name) {
    const busy = { ...this.state.busy };
    delete busy[name];
    this.patch({ busy });
  }
  /** Disable then enable one bundle; never itself, and never a read-only bundle. */
  async restartBundle(name) {
    if (this.state.busy[name] || this.state.bulk !== null || this.state.update !== null || this.installActive()) return;
    if (name === PLUGIN_ID) {
      this.toast("error", "toastRestartSelf");
      return;
    }
    const bundle = this.bundle(name);
    if (bundle === void 0 || bundle.readOnlyReason !== void 0) return;
    const manager = this.service("pluginManager");
    if (!manager) {
      this.toast("error", "toastRestartFailed", { name }, "pluginManager is not available");
      return;
    }
    this.patch({ busy: { ...this.state.busy, [name]: "restart" } });
    const off = await this.callRemote(() => manager.setBundleEnabled(name, false));
    if (this.gone()) return;
    if (!off.ok) {
      this.clearBundleBusy(name);
      this.toast("error", "toastRestartFailed", { name }, failureOf(off.error).message);
      return;
    }
    const offChange = off.value;
    if (offChange?.application === "failed" || offChange?.application === "cancelled") {
      this.clearBundleBusy(name);
      this.toast("error", "toastRestartFailed", { name }, offChange?.error?.message);
      return;
    }
    if (offChange?.application === "restart-required" || offChange?.application === "overridden") {
      await this.callRemote(() => manager.setBundleEnabled(name, true));
      this.clearBundleBusy(name);
      await this.loadProfile();
      this.toast("info", "toastRestartNeedsDSH", { name });
      return;
    }
    const on = await this.callRemote(() => manager.setBundleEnabled(name, true));
    if (this.gone()) return;
    this.clearBundleBusy(name);
    await this.loadProfile();
    this.refreshListingSoon();
    if (!on.ok) {
      this.toast("error", "toastRestartEnableFailed", { name }, failureOf(on.error).message);
      return;
    }
    const onChange = on.value;
    if (onChange?.application === "failed") {
      this.toast("error", "toastRestartEnableFailed", { name }, onChange?.error?.message);
      return;
    }
    if (onChange?.application === "cancelled") {
      this.toast("info", "toastToggleCancelled", { name });
      return;
    }
    this.toast("success", "toastRestarted", { name }, void 0, onChange?.application === "restart-required" ? "restart" : void 0);
  }
  async setRowEnabled(entryId, enabled) {
    if (this.state.bulk?.kind === "update" && this.state.bulk.finished !== true) return;
    const owner = this.state.profile.bundles.find((bundle) => bundle.rows.some((item) => item.entryId === entryId));
    const row = owner?.rows.find((item) => item.entryId === entryId);
    const name = owner?.meta?.title !== void 0 ? this.resolveText(owner.meta.title) : owner?.name ?? row?.moduleName ?? entryId;
    if (this.state.busy[entryId]) return;
    this.patch({ busy: { ...this.state.busy, [entryId]: "toggle" } });
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.setPluginEnabled(entryId, enabled));
    if (this.gone()) return;
    const busy = { ...this.state.busy };
    delete busy[entryId];
    this.patch({ busy });
    this.applyBundleChange(answer, name, enabled ? "toastEnabled" : "toastDisabled");
    await this.loadProfile();
  }
  applyBundleChange(answer, name, successKey) {
    const failedKey = successKey === "toastRemoved" ? "toastRemoveFailed" : "toastToggleFailed";
    if (!answer.ok) {
      this.toast("error", failedKey, { name }, failureOf(answer.error).message);
      return;
    }
    const change = answer.value;
    if (change.application === "failed") {
      this.toast("error", failedKey, { name }, change.error?.message);
      return;
    }
    if (change.application === "overridden") {
      this.toast("info", successKey, { name }, void 0, "overridden");
      return;
    }
    if (change.application === "restart-required") {
      this.toast("info", successKey, { name }, void 0, "restart");
      return;
    }
    if (change.application === "cancelled") {
      this.toast("info", successKey === "toastRemoved" ? "toastRemoveCancelled" : "toastToggleCancelled", { name });
      return;
    }
    this.toast("success", successKey, { name });
  }
  async removeBundle(name) {
    if (this.state.busy[name]) return;
    this.patch({ busy: { ...this.state.busy, [name]: "remove" } });
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.removeBundle(name));
    if (this.gone()) return;
    const busy = { ...this.state.busy };
    delete busy[name];
    this.patch({ busy });
    if (!answer.ok) {
      this.toast("error", "toastRemoveFailed", { name }, failureOf(answer.error).message);
      return;
    }
    const change = answer.value;
    this.applyBundleChange(answer, name, "toastRemoved");
    if (change.application !== "failed" && change.application !== "cancelled") {
      if (this.state.selected?.kind === "installed" && this.state.selected.name === name) {
        this.patch({ selected: null, inspectorOpen: false });
      }
    }
    await this.loadProfile();
    this.refreshListingSoon();
  }
  // ---- detail documents --------------------------------------------------
  async ensureDetail(kind, name, language) {
    if (kind === "market" && !this.hasMarket()) return;
    const entry = kind === "market" ? this.entry(name) : void 0;
    const bundle = kind === "installed" ? this.bundle(name) : void 0;
    if (kind === "market" && entry === void 0) return;
    if (kind === "installed" && bundle === void 0) return;
    const version = kind === "market" ? entry.defaultVersion ?? entry.versions[0]?.version ?? "" : bundle.version ?? "";
    if (kind === "market" && version === "") return;
    const key = detailKey(kind, name, version, language);
    const existing = this.state.details[key];
    if (existing !== void 0 && existing.status !== "error") return;
    if (existing?.status === "error" && existing.retried === true) return;
    const seq = (this.detailSeq.get(key) ?? 0) + 1;
    this.detailSeq.set(key, seq);
    this.patch({ details: { ...this.state.details, [key]: { status: "loading" } } });
    const answer = kind === "market" ? await this.callRemote(() => this.marketService().readEntryDetail(this.state.listing.url, name, version, language, void 0)) : await this.callRemote(() => this.ctx.remote.pluginManager.readBundleDetail(name, language, void 0));
    if (this.gone() || this.detailSeq.get(key) !== seq) return;
    let next;
    if (!answer.ok) {
      next = { status: "error", failure: failureOf(answer.error), retried: true };
    } else if (answer.value.status === "none") {
      next = { status: "empty" };
    } else {
      next = {
        status: "ready",
        markdown: answer.value.markdown,
        origin: answer.value.origin,
        document: answer.value.document,
        path: answer.value.path,
        name,
        version
      };
    }
    const details = { ...this.state.details, [key]: next };
    const keys = Object.keys(details);
    if (keys.length > DETAIL_CACHE_LIMIT) {
      for (const stale of keys.slice(0, keys.length - DETAIL_CACHE_LIMIT)) delete details[stale];
    }
    this.patch({ details });
  }
  retryDetail(kind, name, language) {
    const entry = kind === "market" ? this.entry(name) : void 0;
    const bundle = kind === "installed" ? this.bundle(name) : void 0;
    const version = kind === "market" ? entry?.defaultVersion ?? entry?.versions[0]?.version ?? "" : bundle?.version ?? "";
    const key = detailKey(kind, name, version, language);
    const details = { ...this.state.details };
    delete details[key];
    this.patch({ details });
    void this.ensureDetail(kind, name, language);
  }
  // ---- selection / navigation -------------------------------------------
  /** True while an install RPC is in flight and owns the console. */
  installActive() {
    const phase = this.state.install?.phase;
    return phase === "starting" || phase === "running" || phase === "applying" || phase === "cancelling" || phase === "inspecting";
  }
  /** True while an update RPC is in flight and owns the console. */
  updateActive() {
    const phase = this.state.update?.phase;
    return phase === "checking" || phase === "removing" || phase === "installing";
  }
  select(kind, name) {
    if (this.installActive() || this.updateActive()) {
      this.patch({ installOpen: this.state.install !== null, inspectorOpen: true });
      return;
    }
    this.patch({ selected: { kind, name }, inspectorOpen: true, paletteOpen: false, install: null, installOpen: false, update: null });
    if (kind === "market") this.touchRecent(name);
  }
  closeInspector() {
    const active = this.installActive() || this.updateActive();
    this.patch({
      inspectorOpen: false,
      ...active ? { installOpen: false } : { install: null, installOpen: false, update: null }
    });
  }
  openPalette() {
    this.patch({ paletteOpen: true });
  }
  closePalette() {
    this.patch({ paletteOpen: false });
  }
  openSources() {
    this.patch({ sourcesOpen: true });
  }
  closeSources() {
    this.patch({ sourcesOpen: false });
  }
  toggleRail(open) {
    this.patch({ railOpen: open === void 0 ? !this.state.railOpen : open });
  }
  setLens(lens) {
    if (this.state.lens === lens) return;
    const active = this.installActive() || this.updateActive();
    this.patch({
      lens,
      paletteOpen: false,
      railOpen: false,
      selected: active ? this.state.selected : null,
      inspectorOpen: active,
      ...active ? {} : { install: null, installOpen: false, update: null }
    });
    if (lens === "installed" && this.state.profile.status === "idle") void this.loadProfile();
    if (lens === "updates") {
      if (this.state.updates.status === "idle") void this.checkUpdates();
    }
    if (lens === "discover" && this.state.sources.status === "idle") void this.loadSources();
  }
  // ---- preferences -------------------------------------------------------
  touchRecent(name) {
    const recent = [name, ...this.preferences.recent.filter((item) => item !== name)].slice(0, 8);
    this.preferences = { ...this.preferences, recent };
    this.patch({ preferences: { ...this.preferences } });
    persistPrefs(this.preferences, this.state.sources.selected);
  }
  toggleFavorite(name) {
    const favorites = this.preferences.favorites.includes(name) ? this.preferences.favorites.filter((item) => item !== name) : [...this.preferences.favorites, name];
    this.preferences = { ...this.preferences, favorites };
    this.patch({ preferences: { ...this.preferences } });
    persistPrefs(this.preferences, this.state.sources.selected);
  }
  isFavorite(name) {
    return this.preferences.favorites.includes(name);
  }
  openFavorite(name) {
    if (this.entry(name) !== void 0) {
      this.select("market", name);
      return;
    }
    if (this.bundle(name) !== void 0) {
      this.select("installed", name);
      return;
    }
    this.pendingSelect = name;
    this.patch({ lens: "discover" });
    this.search({ text: name });
    if (this.state.listing !== null) {
      const found = this.state.listing.entries.some((item) => item.name === name);
      if (found) {
        this.pendingSelect = null;
        this.select("market", name);
      }
    }
  }
  /** Open the same bundle in the host Plugins page when that page offers navigation. */
  openInPlugins(name) {
    try {
      const navigation = this.ctx.get?.("pluginNavigation");
      if (typeof navigation?.openBundle === "function") {
        navigation.openBundle(name);
        return;
      }
    } catch {
    }
    try {
      this.ctx.layout.selectPanel("plugins");
    } catch {
    }
  }
  // ---- updates -----------------------------------------------------------
  updateTargets() {
    return this.state.profile.bundles.filter((bundle) => bundle.installed && bundle.update === "registry" && bundle.version !== void 0);
  }
  async checkUpdates() {
    if (this.state.updates.status === "loading") return;
    this.patchUpdates({ status: "loading", error: null });
    if (this.state.profile.status !== "ready") {
      await this.loadProfile();
      if (this.gone()) return;
      if (this.state.profile.status !== "ready") {
        this.patchUpdates({ status: "error", error: this.state.profile.error, checkedAt: Date.now() });
        return;
      }
    }
    const targets = this.updateTargets();
    if (targets.length === 0) {
      this.patchUpdates({ status: "ready", items: {}, error: null, checkedAt: Date.now(), checkedCount: 0 });
      return;
    }
    const run = ++this.epochs.updates;
    this.patchUpdates({ status: "loading", error: null });
    const items = {};
    let index = 0;
    const worker = async () => {
      while (index < targets.length) {
        const target = targets[index++];
        const answer = await this.callRemote(() => this.ctx.remote.pluginManager.listVersions(target.name, void 0, void 0));
        if (this.gone() || run !== this.epochs.updates) return;
        if (!answer.ok) {
          items[target.name] = { status: "error", failure: failureOf(answer.error) };
          continue;
        }
        const value = answer.value;
        if (value.status === "refused") {
          items[target.name] = { status: "error", failure: { code: value.problem, message: value.reason } };
          continue;
        }
        const versions = Array.isArray(value.versions) ? value.versions : [];
        const compatible = versions.filter((version) => version.incompatible === void 0);
        if (compatible.length === 0) {
          items[target.name] = { status: "none", installed: value.installed, versions };
          continue;
        }
        const candidate = compatible.find((version) => !version.prerelease) ?? compatible[0];
        items[target.name] = {
          status: "listed",
          installed: value.installed,
          versions,
          candidate,
          checkedAt: Date.now()
        };
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    if (this.gone() || run !== this.epochs.updates) return;
    this.patchUpdates({ status: "ready", items, error: null, checkedAt: Date.now(), checkedCount: targets.length });
  }
  updateCount() {
    return Object.values(this.state.updates.items).filter((item) => item.status === "listed").length;
  }
  /** The updateable bundles a batch may touch; Atlas itself is excluded. */
  batchUpdateTargets() {
    return this.state.profile.bundles.filter((bundle) => bundle.installed && bundle.name !== PLUGIN_ID).map((bundle) => ({ name: bundle.name, version: this.state.updates.items[bundle.name]?.candidate?.version, item: this.state.updates.items[bundle.name] })).filter((target) => target.item?.status === "listed" && target.version !== void 0).map((target) => ({ name: target.name, version: target.version }));
  }
  stopBulk() {
    if (this.state.bulk?.kind === "update" && this.state.bulk.finished !== true) {
      this.patch({ bulk: { ...this.state.bulk, stopped: true } });
    }
  }
  dismissBulk() {
    if (this.state.bulk?.kind === "update" && this.state.bulk.finished === true) {
      this.patch({ bulk: null });
    }
  }
  /** Update every listed registry bundle, one at a time, with a durable summary. */
  async updateAll() {
    if (this.state.bulk !== null || this.state.update !== null || this.installActive()) return;
    const targets = this.batchUpdateTargets();
    if (targets.length === 0) return;
    const total = targets.length;
    this.patch({
      bulk: {
        kind: "update",
        total,
        done: 0,
        failed: 0,
        current: null,
        currentRequestId: null,
        step: "check",
        stopped: false,
        finished: false,
        failures: []
      }
    });
    let done = 0;
    let failed = 0;
    const failures = [];
    for (const target of targets) {
      const state = this.state.bulk;
      if (state === null || state.kind !== "update" || state.stopped === true) break;
      this.patch({ bulk: { ...state, current: target.name, step: "check", currentRequestId: null } });
      const id = requestId();
      this.patch({ bulk: { ...this.state.bulk, currentRequestId: id } });
      const answer = await this.callRemote(() => this.ctx.remote.pluginManager.updateBundle(target.name, target.version, { requestId: id }));
      if (this.gone()) return;
      const result = answer.ok ? answer.value?.result : void 0;
      const success = answer.ok && result !== void 0 && result.application !== "failed" && result.application !== "cancelled";
      if (success) {
        done += 1;
        const items = { ...this.state.updates.items };
        delete items[target.name];
        this.patchUpdates({ items });
      } else {
        failed += 1;
        failures.push({
          name: target.name,
          message: answer.ok ? result?.error?.message ?? "update failed" : failureOf(answer.error).message
        });
      }
      if (this.state.bulk === null) return;
      this.patch({ bulk: { ...this.state.bulk, done, failed, current: null, currentRequestId: null, step: null, failures } });
    }
    if (this.state.bulk === null) return;
    const stopped = this.state.bulk.stopped === true;
    this.patch({ bulk: { ...this.state.bulk, done, failed, current: null, currentRequestId: null, step: null, stopped, finished: true, failures } });
    await this.loadProfile();
    this.refreshListingSoon();
    if (failed > 0) this.toast("error", "toastBulkUpdateFailed", { done, failed }, failures[0]?.message);
    else this.toast("success", "toastBulkUpdated", { count: done });
  }
  beginUpdate(name, version) {
    if (this.state.bulk !== null) return;
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true });
      return;
    }
    if (this.updateActive()) return;
    const bundle = this.bundle(name);
    if (bundle === void 0) return;
    this.patch({
      update: {
        name,
        from: bundle.version ?? "",
        to: version,
        phase: "confirm",
        requestId: null,
        result: null,
        restore: null,
        failure: null,
        cancelled: false,
        step: "check"
      },
      install: null,
      installOpen: false,
      inspectorOpen: true
    });
  }
  cancelUpdate() {
    if (this.state.update?.phase === "confirm") this.patch({ update: null });
  }
  closeUpdate() {
    if (this.updateActive()) return;
    this.patch({ update: null });
  }
  async confirmUpdate() {
    const update = this.state.update;
    if (update === null || update.phase !== "confirm") return;
    const id = requestId();
    this.patch({ update: { ...update, phase: "checking", requestId: id, step: "check" } });
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.updateBundle(update.name, update.to, { requestId: id }));
    if (this.gone()) return;
    if (!answer.ok) {
      this.patchUpdate({ phase: "failed", failure: failureOf(answer.error) });
      if (!(this.panelActive && this.state.inspectorOpen)) {
        this.toast("error", "toastUpdateFailed", { name: update.name }, failureOf(answer.error).message, void 0, "update");
      }
      return;
    }
    const value = answer.value;
    const result = value.result;
    const failed = result.application === "failed";
    const cancelled = result.application === "cancelled";
    this.patchUpdate({
      phase: failed || cancelled ? "failed" : "done",
      step: value.step,
      result,
      restore: value.restore ?? null,
      failure: failed ? failureOf(result.error) : null,
      cancelled
    });
    if (!(this.panelActive && this.state.inspectorOpen)) {
      if (cancelled) {
        this.toast("info", "toastUpdateCancelled", { name: update.name }, void 0, void 0, "update");
      } else if (failed) {
        this.toast("error", "toastUpdateFailed", { name: update.name }, result.error?.message, void 0, "update");
      } else if (result.application === "restart-required") {
        this.toast("info", "toastUpdated", { name: update.name }, void 0, "restart", "update");
      } else {
        this.toast("success", "toastUpdated", { name: update.name }, void 0, void 0, "update");
      }
    }
    await this.loadProfile();
    this.refreshListingSoon();
    const items = { ...this.state.updates.items };
    delete items[update.name];
    this.patchUpdates({ items });
  }
  onUpdateState(progress) {
    const bulk = this.state.bulk;
    if (bulk?.kind === "update" && bulk.currentRequestId !== null && progress?.requestId === bulk.currentRequestId) {
      if (bulk.finished === true) return;
      const step2 = progress.step === "checking" ? "check" : progress.step === "removing" ? "remove" : progress.step === "installing" || progress.step === "restoring" ? "install" : bulk.step;
      if (bulk.step !== step2) this.patch({ bulk: { ...bulk, step: step2 } });
      return;
    }
    const update = this.state.update;
    if (update === null || update.requestId === null || progress?.requestId !== update.requestId) return;
    if (!["checking", "removing", "installing"].includes(update.phase)) return;
    const step = progress.step === "checking" ? "check" : progress.step === "removing" ? "remove" : progress.step === "installing" || progress.step === "restoring" ? "install" : update.step;
    const phase = step === "check" ? "checking" : step === "remove" ? "removing" : "installing";
    if (update.step === step && update.phase === phase) return;
    this.patchUpdate({ step, phase });
  }
  // ---- installs ----------------------------------------------------------
  beginInstall(name) {
    if (this.state.bulk !== null) return;
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true });
      return;
    }
    if (this.updateActive()) return;
    const entry = this.entry(name);
    if (entry === void 0) return;
    const version = entry.defaultVersion ?? entry.versions[0]?.version;
    if (version === void 0) return;
    this.openInstallMarket(entry, version);
  }
  openInstallMarket(entry, version) {
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true });
      return;
    }
    if (this.updateActive()) return;
    const detail = entry.versions.find((item) => item.version === version) ?? entry.versions[0];
    if (detail === void 0) return;
    const compatible = detail.compatibility?.compatible === true || detail.compatibility?.exempted === true;
    if (!compatible) return;
    this.patch({
      paletteOpen: false,
      inspectorOpen: true,
      installOpen: true,
      update: null,
      install: {
        kind: "market",
        phase: "confirm",
        requestId: null,
        subject: {
          kind: "market",
          name: entry.name,
          title: entry.title,
          version,
          spec: detail.install.spec,
          registry: detail.install.registry,
          npm: detail.source.type === "npm",
          icon: entry.icon,
          description: entry.description,
          author: entry.author,
          compatibility: detail.compatibility,
          enable: true
        },
        inspection: null,
        specDraft: "",
        error: null,
        result: null,
        logs: "",
        logOpen: false,
        progress: null,
        pendingBuilds: [],
        approvedBuilds: []
      }
    });
  }
  beginManualInstall() {
    if (this.installActive()) {
      this.patch({ installOpen: true, inspectorOpen: true });
      return;
    }
    if (this.updateActive()) return;
    this.patch({
      paletteOpen: false,
      inspectorOpen: true,
      installOpen: true,
      update: null,
      install: {
        kind: "manual",
        phase: "input",
        requestId: null,
        subject: null,
        inspection: null,
        specDraft: "",
        error: null,
        result: null,
        logs: "",
        logOpen: false,
        progress: null,
        pendingBuilds: [],
        approvedBuilds: []
      }
    });
  }
  setInstallSpec(spec) {
    if (this.state.install === null) return;
    this.patchInstall({ specDraft: spec, error: null });
  }
  setInstallEnabled(enabled) {
    const install = this.state.install;
    if (install?.subject === null || install?.subject === void 0) return;
    this.patchInstall({ subject: { ...install.subject, enable: enabled } });
  }
  async inspectManual() {
    const install = this.state.install;
    if (install === null || install.phase === "inspecting") return;
    const spec = String(install.specDraft ?? "").trim();
    if (spec === "") return;
    this.patchInstall({ phase: "inspecting", error: null });
    const request = this.state.install;
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.inspect(spec, void 0, void 0));
    if (this.gone() || this.state.install !== request) return;
    if (!answer.ok) {
      this.patchInstall({ phase: "input", error: { kind: "failed", message: failureOf(answer.error).message } });
      return;
    }
    const value = answer.value;
    if (value.status === "refused") {
      this.patchInstall({
        phase: "input",
        error: { kind: "refused", problem: value.problem, message: value.reason }
      });
      return;
    }
    this.patchInstall({
      phase: "confirm",
      inspection: value,
      subject: {
        kind: "manual",
        name: value.name ?? spec,
        title: value.name ?? spec,
        version: value.version ?? "",
        spec,
        registry: value.registry,
        npm: value.kind === "registry",
        icon: void 0,
        description: value.description,
        author: void 0,
        compatibility: { compatible: true },
        enable: true,
        bundle: value.bundle
      },
      error: null
    });
  }
  setInstallLogOpen(open) {
    if (this.state.install === null) return;
    this.patchInstall({ logOpen: open });
  }
  async confirmInstall() {
    const install = this.state.install;
    if (install === null || install.subject === null) return;
    if (install.phase === "starting" || install.phase === "running" || install.phase === "applying" || install.phase === "cancelling") return;
    const subject = install.subject;
    const approved = install.approvedBuilds ?? [];
    this.flushLogBuffer();
    this.logBuffer = "";
    const id = requestId();
    this.installSeq += 1;
    const seq = this.installSeq;
    this.patchInstall({
      phase: "starting",
      requestId: id,
      error: null,
      result: null,
      logs: "",
      logOpen: false,
      progress: null,
      pendingBuilds: []
    });
    const options = {
      enabled: subject.enable !== false,
      requestId: id,
      ...subject.registry === void 0 || subject.registry === null ? {} : { registry: subject.registry },
      ...subject.kind === "market" && subject.name !== void 0 && subject.version !== void 0 ? { expected: { name: subject.name, version: subject.version } } : {},
      ...approved.length === 0 ? {} : { approvedBuilds: approved }
    };
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.installBundle(subject.spec, options));
    if (this.gone() || this.installSeq !== seq) return;
    if (!answer.ok) {
      const failure = failureOf(answer.error);
      this.patchInstall({ phase: "failed", error: failure });
      if (!(this.panelActive && this.state.installOpen)) this.toast("error", "toastFailed", { name: this.subjectName(subject) }, failure.message, void 0, "install");
      return;
    }
    this.settleInstall(answer.value);
  }
  subjectName(subject) {
    if (subject === null || subject === void 0) return "";
    if (subject.title !== void 0 && subject.title !== null) return this.resolveText(subject.title);
    return subject.name ?? "";
  }
  settleInstall(result) {
    this.flushLogBuffer();
    const install = this.state.install;
    if (install === null) return;
    const subject = install.subject;
    const name = this.subjectName(subject);
    const pending = Array.isArray(result.pendingBuilds) ? result.pendingBuilds : [];
    if (result.application === "failed") {
      this.patchInstall({
        phase: "failed",
        result,
        error: failureOf(result.error),
        pendingBuilds: pending
      });
      if (!(this.panelActive && this.state.installOpen)) this.toast("error", "toastFailed", { name }, result.error?.message, void 0, "install");
      return;
    }
    if (result.application === "cancelled") {
      this.patchInstall({ phase: "cancelled", result });
      return;
    }
    this.patchInstall({ phase: "done", result, error: null, pendingBuilds: [] });
    if (!(this.panelActive && this.state.installOpen)) {
      if (result.application === "restart-required") {
        this.toast("info", "toastInstalled", { name }, void 0, "restart", "install");
      } else if (result.application === "overridden") {
        this.toast("info", "toastInstalled", { name }, void 0, "overridden", "install");
      } else {
        this.toast("success", "toastInstalled", { name }, void 0, void 0, "install");
      }
    }
    void this.loadProfile();
    this.refreshListingSoon();
  }
  approveBuilds() {
    const install = this.state.install;
    if (install === null || install.pendingBuilds.length === 0) return;
    this.patchInstall({ approvedBuilds: [...install.pendingBuilds], pendingBuilds: [] });
    void this.confirmInstall();
  }
  async cancelInstall() {
    const install = this.state.install;
    if (install === null || install.requestId === null) return;
    if (install.phase === "starting" || install.phase === "running" || install.phase === "applying" || install.phase === "cancelling") {
      this.patchInstall({ phase: "cancelling" });
      const answer = await this.callRemote(() => this.ctx.remote.pluginManager.cancelInstall(install.requestId));
      const current = this.state.install;
      if (this.gone() || current?.requestId !== install.requestId || !["cancelling", "starting", "running", "applying"].includes(current.phase)) return;
      if (!answer.ok) {
        this.patchInstall({ phase: "unknown", error: failureOf(answer.error) });
        return;
      }
      if (answer.value.status === "cancelled") {
        this.patchInstall({ phase: "cancelled" });
      } else if (answer.value.status === "too-late") {
        this.patchInstall({ phase: "applying" });
      } else {
        this.patchInstall({ phase: "unknown" });
      }
      return;
    }
    this.patch({ install: null, installOpen: false });
  }
  closeInstall() {
    const install = this.state.install;
    if (install === null) return;
    if (install.phase === "starting" || install.phase === "running" || install.phase === "applying" || install.phase === "cancelling") {
      this.patch({ installOpen: false });
      return;
    }
    this.patch({ install: null, installOpen: false });
  }
  openInstall() {
    if (this.state.install !== null) this.patch({ installOpen: true });
  }
  onInstallState(progress) {
    const install = this.state.install;
    if (install === null || progress?.requestId !== install.requestId) return;
    if (!["starting", "running", "applying", "cancelling"].includes(install.phase)) return;
    const phase = install.phase;
    this.patchInstall({ progress });
    if (progress.phase === "cancelling" && phase !== "cancelling") this.patchInstall({ phase: "cancelling" });
    if (progress.phase === "applying" && (phase === "starting" || phase === "running")) this.patchInstall({ phase: "applying" });
    if (progress.phase === "installing" && phase === "starting") this.patchInstall({ phase: "running" });
  }
  onInstallLog(chunk) {
    const install = this.state.install;
    if (install === null || chunk?.requestId !== install.requestId) return;
    this.logBuffer += chunk.text ?? "";
    if (this.logBuffer.length > LOG_LIMIT * 2) this.logBuffer = this.logBuffer.slice(-LOG_LIMIT);
    if (this.logTimer !== null) return;
    this.logTimer = setTimeout(() => {
      this.logTimer = null;
      this.flushLogBuffer();
    }, 90);
  }
  /** Coalesce pnpm output so one install does not repaint the panel per chunk. */
  flushLogBuffer() {
    if (this.logTimer !== null) {
      clearTimeout(this.logTimer);
      this.logTimer = null;
    }
    if (this.logBuffer === "") return;
    const buffered = this.logBuffer;
    this.logBuffer = "";
    this.failedListing = null;
    this.pendingSelect = null;
    const install = this.state.install;
    if (install === null) return;
    const next = `${install.logs}${buffered}`;
    this.patchInstall({ logs: next.length > LOG_LIMIT ? next.slice(next.length - LOG_LIMIT) : next });
  }
  // ---- toast -------------------------------------------------------------
  toast(tone, textKey, params, detail, hint, source) {
    this.patch({
      toast: {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        tone,
        textKey,
        params: params ?? {},
        detail: detail ?? null,
        hint: hint ?? null,
        source: source ?? "profile"
      }
    });
  }
  dismissToast() {
    this.patch({ toast: null });
  }
  openToast() {
    const toast = this.state.toast;
    this.patch({ toast: null });
    this.ctx.layout.selectPanel(PANEL_ID);
    if (toast?.hint === "updates") this.setLens("updates");
    if (this.state.install !== null) this.patch({ installOpen: true });
  }
  // ---- connection reset --------------------------------------------------
  reset() {
    this.epochs.sources += 1;
    this.epochs.listing += 1;
    this.epochs.profile += 1;
    this.epochs.updates += 1;
    if (this.searchTimer !== null) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    if (this.profileTimer !== null) {
      clearTimeout(this.profileTimer);
      this.profileTimer = null;
    }
    if (this.listingTimer !== null) {
      clearTimeout(this.listingTimer);
      this.listingTimer = null;
    }
    if (this.logTimer !== null) {
      clearTimeout(this.logTimer);
      this.logTimer = null;
    }
    this.logBuffer = "";
    this.failedListing = null;
    this.pendingSelect = null;
    const install = this.state.install;
    const keepInstall = install !== null && !["done", "failed", "cancelled"].includes(install.phase);
    const recoverId = keepInstall ? install.requestId : null;
    this.booted = false;
    this.bootPromise = null;
    this.state = {
      ...INITIAL,
      preferences: { ...this.preferences },
      install: keepInstall ? { ...install, phase: "unknown" } : null,
      installOpen: keepInstall ? this.state.installOpen : false,
      lens: this.state.lens,
      toast: this.state.toast
    };
    this.emit();
    this.boot();
    if (recoverId !== null) void this.recoverInstall(recoverId);
  }
  /** After a reconnect, ask the Host whether a pending install still owns a request. */
  async recoverInstall(id) {
    const answer = await this.callRemote(() => this.ctx.remote.pluginManager.waitForInstall(id));
    if (this.gone() || this.state.install?.requestId !== id) return;
    if (!answer.ok) {
      this.patchInstall({ phase: "unknown", error: failureOf(answer.error) });
      return;
    }
    if (answer.value !== null) this.settleInstall(answer.value);
  }
};

// src/client/inspector.jsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Section({ title, children, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "atlas-detail-section", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-section-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "atlas-detail-section-title", children: title }),
      action
    ] }),
    children
  ] });
}
function Fact({ label, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-fact", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { children })
  ] });
}
function ExternalLink({ href, children }) {
  const safe = safeExternalUrl(href);
  if (safe === void 0) return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { className: "atlas-detail-link", href: safe, target: "_blank", rel: "noopener noreferrer", children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconExternal, { size: 11 })
  ] });
}
function ErrorBox({ message, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-error-box", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconAlert, { size: 15 }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: message }),
    action
  ] });
}
function Spinner({ label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "atlas-inline-loading", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-spinner", "aria-hidden": "true" }),
    label
  ] });
}
function Checkbox({ checked, onChange, label, disabled }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "atlas-checkbox", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", checked, disabled, onChange: (event) => {
      onChange(event.target.checked);
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-checkbox-box", "aria-hidden": "true", children: checked ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconCheck, { size: 10 }) : null }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: label })
  ] });
}
function DetailDocument({ t, controller, kind, name, version, language, details }) {
  const key = detailKey(kind, name, version ?? "", language);
  const detail = details[key];
  const documentId = detail?.status === "ready" && kind === "market" ? detail.document : void 0;
  const sourcePath = detail?.status === "ready" && kind === "installed" ? detail.path : void 0;
  const resolveImage = (0, import_react3.useCallback)((destination) => {
    try {
      if (kind === "market") {
        if (documentId === void 0) return void 0;
        return new URL(`api/plugin-market/detail-file?document=${encodeURIComponent(documentId)}&path=${encodeURIComponent(destination)}`, globalThis.document.baseURI).href;
      }
      if (sourcePath === void 0) return void 0;
      const url = new URL("api/plugin-manager/detail-file", globalThis.document.baseURI);
      url.searchParams.set("bundle", name);
      url.searchParams.set("document", sourcePath);
      url.searchParams.set("path", destination);
      return url.href;
    } catch {
      return void 0;
    }
  }, [documentId, sourcePath, kind, name]);
  if (detail === void 0 || detail.status === "loading") return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Spinner, { label: t("loadDetail") });
  if (detail.status === "error") {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      ErrorBox,
      {
        message: detail.failure?.message ?? t(detailErrorKey(detail.failure)),
        action: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm", onClick: () => {
          controller.retryDetail(kind, name, language);
        }, children: t("retry") })
      }
    );
  }
  if (detail.status === "empty") return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-muted", children: t("readmeUnavailable") });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    AtlasMarkdown,
    {
      markdown: detail.markdown,
      resolveImage,
      truncatedLabel: t("detailTruncated")
    }
  );
}
function Versions({ t, controller, entry, language, onInstall, onUpdate }) {
  const [expanded, setExpanded] = (0, import_react3.useState)(false);
  const versions = entry.versions;
  const shown = expanded ? versions : versions.slice(0, 6);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    Section,
    {
      title: t("versions"),
      action: versions.length > 6 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-link-btn", onClick: () => {
        setExpanded((value) => !value);
      }, children: expanded ? t("showLess") : t("showAll") }) : void 0,
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { className: "atlas-versions", children: shown.map((version) => {
        const installed = entry.installation.installedVersion === version.version;
        const compatible = versionCompatible(version);
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { className: "atlas-version-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-version-id", children: version.version }),
          version.version === entry.defaultVersion ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: "info", children: t("latest") }) : null,
          isPrerelease(version.version) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: "neutral", children: t("prerelease") }) : null,
          installed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: "success", children: t("installedVersion") }) : null,
          compatible ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: "warning", children: t("incompatible", { runtime: version.compatibility.runtimeVersion }) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-version-date", children: formatDate(version.publishTimestamp, language) }),
          version.update === true && compatible ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-link-btn", onClick: () => {
            onUpdate(version);
          }, children: t("update") }) : entry.installation.status === "not-installed" && compatible ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-link-btn", onClick: () => {
            onInstall(version);
          }, children: t("install") }) : null
        ] }, version.version);
      }) })
    }
  );
}
function MarketInspector({ t, controller, entry, listing, language, preferences, details, resolveText }) {
  const title = entryTitle(entry, resolveText);
  const version = presentedVersion(entry);
  const update = updateCandidate(entry);
  const favorite = preferences.favorites.includes(entry.name);
  const installed = entry.installation.status !== "not-installed";
  const bundle = controller.bundle(entry.name);
  const category = entry.metadata?.category === void 0 ? void 0 : listing?.metadata?.categories?.[entry.metadata.category];
  const labels = (entry.metadata?.labels ?? []).map((id) => listing?.metadata?.labels?.[id]).filter(Boolean).slice(0, 4);
  const actions = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-actions", children: [
    update === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary atlas-btn-block", onClick: () => {
      controller.beginUpdate(entry.name, update.version);
    }, children: t("updateTo", { version: update.version }) }),
    update === void 0 && !installed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        className: "atlas-btn atlas-btn-primary atlas-btn-block",
        disabled: version !== void 0 && !versionCompatible(version),
        title: version === void 0 || versionCompatible(version) ? void 0 : t("incompatible", { runtime: version.compatibility.runtimeVersion }),
        onClick: () => {
          controller.beginInstall(entry.name);
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconDownload, { size: 14 }),
          t("installAndEnable")
        ]
      }
    ) : null,
    update === void 0 && installed && bundle !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-block", onClick: () => {
      controller.openInPlugins(entry.name);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconExternal, { size: 13 }),
      t("openInPlugins")
    ] }) : null,
    update === void 0 && installed && bundle === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-detail-note", children: t(entry.installation.status === "provided" ? "providedByDsh" : "installed") }) : null
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-inspector-body", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-hero", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PluginIcon, { src: entry.icon, title, size: 52 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-title-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "atlas-detail-title", children: title }),
          version === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: "neutral", children: version.version })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-detail-package", children: entry.name }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "atlas-detail-author", children: [
          entry.author === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: entry.author }),
          category === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: resolveText(category.title) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-icon-btn atlas-star atlas-detail-star",
          "data-on": favorite ? "true" : void 0,
          "aria-label": favorite ? t("unfavorite") : t("favorite"),
          "aria-pressed": favorite,
          onClick: () => {
            controller.toggleFavorite(entry.name);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconStar, { size: 15, filled: favorite })
        }
      )
    ] }),
    actions,
    entry.description === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-detail-desc", children: entryDescription(entry, resolveText) }),
    version !== void 0 && !versionCompatible(version) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "note", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconAlert, { size: 13 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("incompatible", { runtime: version.compatibility.runtimeVersion }) })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Section, { title: t("facts"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("dl", { className: "atlas-facts", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("version"), children: version?.version ?? "\u2014" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("published"), children: version === void 0 ? "\u2014" : formatDate(version.publishTimestamp, language, "long") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("packageName"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: entry.name }) }),
      entry.author === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("author"), children: entry.author }),
      category === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("category"), children: resolveText(category.title) }),
      labels.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("labels"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-fact-tags", children: labels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: "neutral", children: resolveText(label.title) }, resolveText(label.title))) }) }),
      entry.homepage === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("homepage"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ExternalLink, { href: entry.homepage, children: entry.homepage }) }),
      entry.repository === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Fact, { label: t("repository"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ExternalLink, { href: entry.repository.url, children: entry.repository.url }),
        entry.repository.directory === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { className: "atlas-fact-dir", children: entry.repository.directory })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      Versions,
      {
        t,
        controller,
        entry,
        language,
        onInstall: (next) => {
          controller.openInstallMarket(entry, next.version);
        },
        onUpdate: (next) => {
          controller.beginUpdate(entry.name, next.version);
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Section, { title: t("about"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DetailDocument, { t, controller, kind: "market", name: entry.name, version: version?.version, language, details }) })
  ] });
}
function InstalledInspector({ t, controller, bundle, updates, busy, language, preferences, details, resolveText }) {
  const title = bundleTitle(bundle, resolveText);
  const status = bundleStatus(bundle);
  const favorite = preferences.favorites.includes(bundle.name);
  const bundleBusy = busy[bundle.name] !== void 0;
  const readOnly = bundle.readOnlyReason !== void 0;
  const updateItem = updates.items[bundle.name];
  const candidate = updateItem?.status === "listed" ? updateItem.candidate : void 0;
  const [confirmRemove, setConfirmRemove] = (0, import_react3.useState)(false);
  const rows = bundle.rows ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-inspector-body", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-hero", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PluginIcon, { src: bundle.meta?.icon, title, size: 52 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-title-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "atlas-detail-title", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: status === "active" ? "success" : status === "error" ? "error" : status === "available" ? "info" : "neutral", children: t(statusLabelKey(status)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-detail-package", children: bundle.name }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-detail-author", children: bundle.version === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
          "v",
          bundle.version
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-icon-btn atlas-star atlas-detail-star",
          "data-on": favorite ? "true" : void 0,
          "aria-label": favorite ? t("unfavorite") : t("favorite"),
          "aria-pressed": favorite,
          onClick: () => {
            controller.toggleFavorite(bundle.name);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconStar, { size: 15, filled: favorite })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-actions", children: [
      readOnly ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-detail-note", children: t("managedElsewhere") }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-detail-toggle-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: bundle.enabled ? t("enabled") : t("disabled") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Switch,
          {
            checked: bundle.enabled,
            disabled: bundleBusy,
            label: t("toggleBundle", { name: title }),
            onChange: (enabled) => {
              void controller.setBundleEnabled(bundle.name, enabled);
            }
          }
        )
      ] }),
      candidate === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary atlas-btn-block", onClick: () => {
        controller.beginUpdate(bundle.name, candidate.version);
      }, children: t("updateTo", { version: candidate.version }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-block", onClick: () => {
        controller.openInPlugins(bundle.name);
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconExternal, { size: 13 }),
        t("openInPlugins")
      ] })
    ] }),
    bundle.error === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBox, { message: bundle.error.diagnostic ?? bundle.error.code ?? t("errorUnknown") }),
    bundleDescription(bundle, resolveText) === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-detail-desc", children: bundleDescription(bundle, resolveText) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Section, { title: `${t("rows")}${rows.length === 0 ? "" : ` \xB7 ${rows.length}`}`, children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-muted", children: t("noParts") }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { className: "atlas-parts", children: rows.map((row) => {
      const info = row.entryId !== void 0 ? controller.plugin(row.entryId) : void 0;
      const rowTitle = row.meta?.title === void 0 ? row.moduleName : resolveText(row.meta.title);
      const rowBusy = row.entryId === void 0 ? false : busy[row.entryId] !== void 0;
      const rowReadOnly = row.entryId === void 0 || info?.readOnlyReason !== void 0;
      const enabled = info?.enabled ?? false;
      const rowFailed = info?.fiberPhase === "failed" || info?.diagnostic !== void 0;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { className: "atlas-part", "data-failed": rowFailed ? "true" : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-part-dot", "data-on": enabled ? "true" : void 0, "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "atlas-part-text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "atlas-part-title", children: [
            rowTitle,
            rowFailed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tag, { tone: "error", children: t("failed") }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "atlas-part-meta", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: row.rowId }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: row.moduleName }),
            info?.fiberPhase === void 0 || info?.fiberPhase === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t(rowPhaseKey(info.fiberPhase)) })
          ] }),
          info?.diagnostic === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-part-diagnostic", children: info.diagnostic })
        ] }),
        row.entryId === void 0 || rowReadOnly ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-row-note", children: t("unaddressable") }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Switch,
          {
            checked: info?.enabled ?? false,
            disabled: rowBusy || rowReadOnly,
            label: t("toggleRow", { name: rowTitle }),
            onChange: (next) => {
              void controller.setRowEnabled(row.entryId, next);
            }
          }
        )
      ] }, row.rowId);
    }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Section, { title: t("facts"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("dl", { className: "atlas-facts", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("packageName"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: bundle.name }) }),
      bundle.version === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("version"), children: bundle.version }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("source"), children: bundle.installed ? bundle.source ?? t("managedBy") : t("sourceNotInstalled") }),
      bundle.readOnlyReason === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("managedElsewhere"), children: bundle.readOnlyReason }),
      bundle.update === "git" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("update"), children: t("gitUpdateHint") }) : null
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Section, { title: t("about"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DetailDocument, { t, controller, kind: "installed", name: bundle.name, version: bundle.version, language, details }) }),
    bundle.removable === true ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Section, { title: t("remove"), children: confirmRemove ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-danger", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-danger-text", children: t("removeBody") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-danger-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          setConfirmRemove(false);
        }, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-danger", disabled: bundleBusy, onClick: () => {
          setConfirmRemove(false);
          void controller.removeBundle(bundle.name);
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconTrash, { size: 13 }),
          bundleBusy ? t("removing") : t("confirmRemove")
        ] })
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-danger-quiet", onClick: () => {
      setConfirmRemove(true);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconTrash, { size: 13 }),
      t("remove")
    ] }) }) : null
  ] });
}
function installPendingNames(t, pending) {
  return t("installPendingBuilds", { count: pending.length, names: pending.join(", ") });
}
function UpdateSheet({ t, controller, update, bundle, language, resolveText }) {
  const title = bundle === void 0 ? update.name : bundleTitle(bundle, resolveText);
  const stepIndex = update.phase === "done" ? 3 : update.step === "install" ? 2 : update.step === "remove" ? 1 : 0;
  const steps = [
    ["updateStepCheck", 0],
    ["updateStepRemove", 1],
    ["updateStepInstall", 2]
  ];
  const running = ["checking", "removing", "installing"].includes(update.phase);
  const pending = update.result?.pendingBuilds ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-inspector-body atlas-sheet", role: "region", "aria-label": t("updatesTitle"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-sheet-eyebrow", children: t("lensUpdates") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "atlas-sheet-title", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "atlas-detail-package", children: [
          update.from,
          " \u2192 ",
          update.to
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-icon-btn", "aria-label": t("close"), disabled: running, onClick: () => {
        controller.closeUpdate();
      }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconClose, { size: 14 }) })
    ] }),
    running ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Spinner, { label: t("updating") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ol", { className: "atlas-steps", "aria-live": "polite", children: steps.map(([key, index]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { className: "atlas-step", "data-state": index < stepIndex ? "done" : index === stepIndex ? "active" : "idle", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-step-mark", "aria-hidden": "true", children: index < stepIndex ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconCheck, { size: 10 }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t(key) })
      ] }, key)) })
    ] }) : null,
    update.phase === "confirm" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sheet-body", children: t("updateTo", { version: update.to }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          controller.cancelUpdate();
        }, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.confirmUpdate();
        }, children: t("updateNow") })
      ] })
    ] }) : null,
    update.phase === "done" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", "data-tone": "success", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconCheck, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: update.result?.application === "restart-required" ? t("updateRestart", { version: update.to }) : t("updateDone", { version: update.to }) })
      ] }),
      update.restore === void 0 || update.restore === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconInfo, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("updateRestored") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "atlas-sheet-actions", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
        controller.closeUpdate();
      }, children: t("close") }) })
    ] }) : null,
    update.phase === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      update.cancelled === true ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconInfo, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("updateCancelled") })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBox, { message: update.failure?.message ?? t("updateFailed") }),
      pending.length === 0 || update.cancelled === true ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-builds", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "note", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconAlert, { size: 13 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("updateNeedsBuilds") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sheet-note", children: installPendingNames(t, pending) })
      ] }),
      update.restore === void 0 || update.restore === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconInfo, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("updateRestored") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        pending.length === 0 || update.cancelled === true ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          controller.openInPlugins(update.name);
          controller.closeUpdate();
        }, children: t("openPluginsForBuilds") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          controller.closeUpdate();
        }, children: t("close") })
      ] })
    ] }) : null,
    update.phase === "done" || update.phase === "failed" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sheet-note", children: t("releaseNotesUnavailable") })
  ] });
}
function InstallSubjectFacts({ t, subject, inspection }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("dl", { className: "atlas-facts atlas-sheet-facts", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("packageName"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: subject.name ?? inspection?.name ?? subject.spec }) }),
    subject.version === void 0 || subject.version === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("version"), children: subject.version }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("packageSpec"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { className: "atlas-wrap", children: subject.spec }) }),
    subject.registry === void 0 || subject.registry === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("source"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { className: "atlas-wrap", children: subject.registry }) }),
    inspection?.host === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("homepage"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: inspection.host }) }),
    inspection?.bundle === false ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Fact, { label: t("rows"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-warn-text", children: t("inspectNoBundle") }) }) : null
  ] });
}
function InstallSteps({ t, install }) {
  const phase = install.phase;
  const index = phase === "done" ? 3 : phase === "applying" ? 2 : phase === "running" ? 1 : 0;
  const steps = ["installPhaseStarting", "installPhaseInstalling", "installPhaseApplying", "installPhaseDone"];
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ol", { className: "atlas-steps", "aria-live": "polite", children: steps.map((key, step) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { className: "atlas-step", "data-state": step < index ? "done" : step === index ? "active" : "idle", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-step-mark", "aria-hidden": "true", children: step < index ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconCheck, { size: 10 }) : null }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t(key) }),
    key === "installPhaseInstalling" && install.progress?.attempt !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-step-meta", children: t("installPhaseAttempt", { index: install.progress.attempt.index, total: install.progress.attempt.total }) }) : null
  ] }, key)) });
}
function InstallSheet({ t, controller, install, language, resolveText }) {
  const subject = install.subject;
  const title = subject?.title === void 0 || subject.title === "" ? subject?.name ?? t("installSpecTitle") : resolveText(subject.title);
  const busy = ["starting", "running", "applying", "cancelling"].includes(install.phase);
  const logs = install.logs ?? "";
  const close = () => {
    controller.closeInstall();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-inspector-body atlas-sheet", role: "region", "aria-label": t("installSheetTitle", { name: title }), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-sheet-eyebrow", children: install.kind === "manual" ? t("installFromSpec") : t("install") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "atlas-sheet-title", children: install.kind === "manual" && install.phase === "input" ? t("installSpecTitle") : t("installSheetTitle", { name: title }) }),
        subject === null || subject === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-detail-package", children: subject.spec })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-icon-btn", "aria-label": t("close"), onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconClose, { size: 14 }) })
    ] }),
    install.phase === "input" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sheet-body", children: t("installSpecBody") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          className: "atlas-spec-input",
          value: install.specDraft ?? "",
          placeholder: t("installSpecPlaceholder"),
          "aria-label": t("packageSpec"),
          spellCheck: false,
          autoComplete: "off",
          onChange: (event) => {
            controller.setInstallSpec(event.target.value);
          },
          onKeyDown: (event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void controller.inspectManual();
            }
          }
        }
      ),
      install.error === null || install.error === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBox, { message: install.error.message ?? t("inspectRefused") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: close, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", disabled: (install.specDraft ?? "").trim() === "", onClick: () => {
          void controller.inspectManual();
        }, children: t("inspect") })
      ] })
    ] }) : null,
    install.phase === "inspecting" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Spinner, { label: t("inspecting") }) : null,
    install.phase === "confirm" && subject !== null && subject !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sheet-body", children: t("installConfirmBody") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(InstallSubjectFacts, { t, subject, inspection: install.inspection }),
      subject.compatibility?.compatible === false && subject.compatibility?.exempted !== true ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconAlert, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("incompatible", { runtime: subject.compatibility.runtimeVersion }) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconInfo, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("installBuildWarning") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Checkbox, { checked: subject.enable !== false, onChange: (enabled) => {
        controller.setInstallEnabled(enabled);
      }, label: t("enableAfterInstall") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: close, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            type: "button",
            className: "atlas-btn atlas-btn-primary",
            disabled: subject.kind === "manual" && subject.bundle === false,
            onClick: () => {
              void controller.confirmInstall();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconDownload, { size: 13 }),
              t(subject.enable !== false ? "installAndEnable" : "install")
            ]
          }
        )
      ] })
    ] }) : null,
    install.phase === "starting" || install.phase === "running" || install.phase === "applying" || install.phase === "cancelling" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sr-only", role: "status", "aria-live": "polite", children: install.phase === "applying" ? t("installPhaseApplying") : install.phase === "cancelling" ? t("installPhaseCancelling") : t("installPhaseInstalling") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Spinner, { label: install.phase === "cancelling" ? t("installPhaseCancelling") : t("installPhaseInstalling") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(InstallSteps, { t, install }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", disabled: install.phase === "cancelling", onClick: () => {
          void controller.cancelInstall();
        }, children: install.phase === "cancelling" ? t("installPhaseCancelling") : t("cancelInstall") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: close, children: t("closeSheet") })
      ] })
    ] }) : null,
    install.phase === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBox, { message: install.error?.message ?? t("installPhaseFailed") }),
      install.error?.diagnostic === void 0 || install.error.diagnostic === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sheet-note", children: install.error.diagnostic }),
      install.pendingBuilds.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-builds", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "note", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconAlert, { size: 13 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("installPendingBuilds", { count: install.pendingBuilds.length, names: install.pendingBuilds.join(", ") }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-sheet-note", children: t("approveBuildsHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          controller.approveBuilds();
        }, children: t("approveBuilds") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: close, children: t("close") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.confirmInstall();
        }, children: t("retry") })
      ] })
    ] }) : null,
    install.phase === "done" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", "data-tone": "success", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconCheck, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: install.result?.application === "restart-required" ? t("installRestart") : install.result?.application === "overridden" ? t("installOverridden") : install.result?.enabled === false ? t("installDisabled") : t("installApplied") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        install.result?.bundle === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          controller.select("installed", install.result.bundle);
          controller.closeInstall();
        }, children: t("open") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: close, children: t("close") })
      ] })
    ] }) : null,
    install.phase === "cancelled" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconInfo, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("installPhaseCancelled") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-sheet-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: close, children: t("close") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.confirmInstall();
        }, children: t("retry") })
      ] })
    ] }) : null,
    install.phase === "unknown" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "atlas-notice", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconInfo, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("installPhaseUnknown") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "atlas-sheet-actions", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-btn", onClick: close, children: t("close") }) })
    ] }) : null,
    logs === "" || busy === false && install.phase !== "failed" && install.phase !== "done" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-log", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-link-btn", onClick: () => {
        controller.setInstallLogOpen(!install.logOpen);
      }, "aria-expanded": install.logOpen, children: install.logOpen ? t("hideLog") : t("viewLog") }),
      install.logOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("pre", { className: "atlas-log-pre", children: logs }) : null
    ] })
  ] });
}
function EmptyInspector({ t }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-inspector-empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-empty-mark", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(AtlasMark, { size: 40 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "atlas-empty-title", children: t("selectHint") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-empty-body", children: t("selectHintBody", { kbd: modifierKey(t) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-empty-hints", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("kbd", { className: "atlas-kbd", children: [
          modifierKey(t),
          " K"
        ] }),
        " ",
        t("quickFind")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconPackage, { size: 13 }),
        " ",
        t("lensInstalled")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconDownload, { size: 13 }),
        " ",
        t("lensUpdates")
      ] })
    ] })
  ] });
}
function AtlasInspector({ t, controller, lens, sources, listing, profile, updates, selected, install, installOpen, update, language, resolveText, preferences, details, busy, onClose }) {
  const consoleOpen = installOpen && install !== null || update !== null;
  const sheetRef = (0, import_react3.useRef)(null);
  const restoreRef = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    if (!consoleOpen) return void 0;
    restoreRef.current = document.activeElement;
    const frame = requestAnimationFrame(() => {
      sheetRef.current?.focus();
    });
    return () => {
      cancelAnimationFrame(frame);
      const previous = restoreRef.current;
      if (previous !== null && typeof previous.focus === "function") previous.focus();
    };
  }, [consoleOpen]);
  (0, import_react3.useEffect)(() => {
    if (!consoleOpen) return void 0;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (controller.state.installOpen && controller.state.install !== null) controller.closeInstall();
      else if (controller.state.update !== null) controller.closeUpdate();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [consoleOpen, controller]);
  const entity = (0, import_react3.useMemo)(() => {
    if (selected === null) return null;
    if (selected.kind === "market") {
      const entry = controller.entry(selected.name);
      return entry === void 0 ? null : { kind: "market", entry };
    }
    const bundle = controller.bundle(selected.name);
    return bundle === void 0 ? null : { kind: "installed", bundle };
  }, [selected, controller, listing?.fetchedAt, listing?.entries, profile.bundles]);
  let body;
  if (installOpen && install !== null) {
    body = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(InstallSheet, { t, controller, install, language, resolveText });
  } else if (update !== null) {
    body = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(UpdateSheet, { t, controller, update, bundle: controller.bundle(update.name), language, resolveText });
  } else if (entity?.kind === "market") {
    body = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(MarketInspector, { t, controller, entry: entity.entry, listing, language, preferences, details, resolveText });
  } else if (entity?.kind === "installed") {
    body = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(InstalledInspector, { t, controller, bundle: entity.bundle, updates, busy, language, preferences, details, resolveText }, entity.bundle.name);
  } else {
    body = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(EmptyInspector, { t });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("aside", { className: "atlas-inspector", "aria-label": t("details"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "atlas-icon-btn atlas-inspector-close", "aria-label": t("close"), onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconChevronLeft, { size: 15 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "atlas-inspector-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { ref: sheetRef, tabIndex: -1, className: consoleOpen ? "atlas-console-focus" : void 0, children: body }) })
  ] });
}

// src/client/palette.jsx
var import_react4 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var GROUPS = ["plugins", "installed", "commands"];
function ResultRow({ id, item, active, onHover, onSelect }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "li",
    {
      id,
      role: "option",
      "aria-selected": active,
      className: "atlas-palette-row",
      "data-active": active ? "true" : void 0,
      onMouseMove: onHover,
      onMouseDown: (event) => {
        event.preventDefault();
        onSelect(item);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-palette-icon", children: item.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "atlas-palette-text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-palette-title", children: item.title }),
          item.subtitle === void 0 || item.subtitle === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-palette-subtitle", children: item.subtitle })
        ] }),
        item.badge === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-palette-badge", children: item.badge })
      ]
    }
  );
}
function AtlasPalette({ t, controller, listing, profile, preferences, resolveText, language }) {
  const [query, setQuery] = (0, import_react4.useState)("");
  const [active, setActive] = (0, import_react4.useState)(0);
  const deferredQuery = (0, import_react4.useDeferredValue)(query);
  const inputRef = (0, import_react4.useRef)(null);
  const listRef = (0, import_react4.useRef)(null);
  const dialogRef = (0, import_react4.useRef)(null);
  const restoreRef = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    restoreRef.current = document.activeElement;
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      cancelAnimationFrame(frame);
      const previous = restoreRef.current;
      if (previous !== null && typeof previous.focus === "function") previous.focus();
    };
  }, []);
  const commandItems = (0, import_react4.useMemo)(() => [
    { id: "command:refresh", title: t("commandRefresh"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconRefresh, { size: 14 }), run: () => {
      controller.setLens("discover");
      controller.refreshMarket();
    } },
    { id: "command:sources", title: t("commandSources"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconSliders, { size: 14 }), run: () => {
      controller.openSources();
    } },
    { id: "command:install", title: t("commandInstall"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconPlus, { size: 14 }), run: () => {
      controller.beginManualInstall();
    } },
    { id: "command:installed", title: t("commandInstalled"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconPackage, { size: 14 }), run: () => {
      controller.setLens("installed");
    } },
    { id: "command:updates", title: t("commandUpdates"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconDownload, { size: 14 }), run: () => {
      controller.setLens("updates");
    } },
    { id: "command:discover", title: t("commandDiscover"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconGrid, { size: 14 }), run: () => {
      controller.setLens("discover");
    } }
  ], [t, controller]);
  const results = (0, import_react4.useMemo)(() => {
    const needle = deferredQuery.trim();
    const groups2 = { plugins: [], installed: [], commands: [] };
    if (needle === "") {
      for (const name of preferences.favorites.slice(0, 4)) {
        const entry = controller.entry(name);
        const bundle = controller.bundle(name);
        if (entry !== void 0) {
          groups2.plugins.push({ id: `favorite:${name}`, title: entryTitle(entry, resolveText), subtitle: t("favorites"), badge: t("favoriteShort"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PluginIcon, { src: entry.icon, title: entryTitle(entry, resolveText), size: 24 }), run: () => {
            controller.openFavorite(name);
          } });
        } else if (bundle !== void 0) {
          groups2.installed.push({ id: `favorite:${name}`, title: bundleTitle(bundle, resolveText), subtitle: t("favorites"), badge: t("favoriteShort"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PluginIcon, { src: bundle.meta?.icon, title: bundleTitle(bundle, resolveText), size: 24 }), run: () => {
            controller.openFavorite(name);
          } });
        }
      }
      for (const name of preferences.recent.slice(0, 3)) {
        const entry = controller.entry(name);
        const bundle = controller.bundle(name);
        if (entry !== void 0 && !groups2.plugins.some((item) => item.id === `favorite:${name}`)) {
          groups2.plugins.push({ id: `recent:${name}`, title: entryTitle(entry, resolveText), subtitle: t("recent"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PluginIcon, { src: entry.icon, title: entryTitle(entry, resolveText), size: 24 }), run: () => {
            controller.openFavorite(name);
          } });
        } else if (bundle !== void 0 && !groups2.installed.some((item) => item.id === `favorite:${name}`)) {
          groups2.installed.push({ id: `recent:${name}`, title: bundleTitle(bundle, resolveText), subtitle: t("recent"), icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PluginIcon, { src: bundle.meta?.icon, title: bundleTitle(bundle, resolveText), size: 24 }), run: () => {
            controller.openFavorite(name);
          } });
        }
      }
      groups2.commands.push(...commandItems.map((item) => ({ ...item, subtitle: void 0, badge: void 0 })));
      return groups2;
    }
    const catalog = listing?.entries ?? [];
    const scored = [];
    for (const entry of catalog) {
      const score = fuzzyScore(needle, entryHaystack(entry, resolveText));
      if (score > 0) scored.push({ entry, score });
    }
    scored.sort((left, right) => right.score - left.score);
    groups2.plugins.push(...scored.slice(0, 8).map(({ entry }) => ({
      id: `market:${entry.name}`,
      title: entryTitle(entry, resolveText),
      subtitle: entryDescription(entry, resolveText) || entry.name,
      badge: entry.installation.status === "not-installed" ? void 0 : t("installed"),
      icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PluginIcon, { src: entry.icon, title: entryTitle(entry, resolveText), size: 24 }),
      run: () => {
        controller.select("market", entry.name);
      }
    })));
    const bundles = profile.bundles.filter(isListableBundle).map((bundle) => ({ bundle, score: fuzzyScore(needle, bundleHaystack(bundle, resolveText)) })).filter((item) => item.score > 0).sort((left, right) => right.score - left.score);
    groups2.installed.push(...bundles.slice(0, 6).map(({ bundle }) => ({
      id: `installed:${bundle.name}`,
      title: bundleTitle(bundle, resolveText),
      subtitle: bundle.name,
      badge: t(statusLabelKey(bundleStatus(bundle))),
      icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PluginIcon, { src: bundle.meta?.icon, title: bundleTitle(bundle, resolveText), size: 24 }),
      run: () => {
        controller.select("installed", bundle.name);
      }
    })));
    groups2.commands.push(...commandItems.map((item) => ({ ...item, score: fuzzyScore(needle, item.title) })).filter((item) => item.score > 0).sort((left, right) => right.score - left.score).slice(0, 4).map(({ score, ...item }) => ({ ...item, subtitle: void 0, badge: void 0 })));
    return groups2;
  }, [deferredQuery, listing, profile.bundles, preferences, commandItems, controller, resolveText, t]);
  const flat = (0, import_react4.useMemo)(() => GROUPS.flatMap((group) => results[group]), [results]);
  (0, import_react4.useEffect)(() => {
    if (active >= flat.length) setActive(flat.length === 0 ? 0 : flat.length - 1);
  }, [active, flat.length]);
  (0, import_react4.useEffect)(() => {
    const id = `atlas-palette-${active}`;
    const element = document.getElementById(id);
    if (element !== null) element.scrollIntoView({ block: "nearest" });
  }, [active]);
  const run = (item) => {
    controller.closePalette();
    item.run();
  };
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      controller.closePalette();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index2) => flat.length === 0 ? 0 : (index2 + 1) % flat.length);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index2) => flat.length === 0 ? 0 : (index2 - 1 + flat.length) % flat.length);
      return;
    }
    if (event.key === "Enter") {
      if (document.activeElement !== inputRef.current) return;
      event.preventDefault();
      const item = flat[active];
      if (item !== void 0) run(item);
      return;
    }
    if (event.key === "Tab") {
      const focusables = dialogRef.current?.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])') ?? [];
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };
  let index = 0;
  const groups = GROUPS.map((group) => {
    const items = results[group];
    if (items.length === 0) return null;
    const title = group === "plugins" ? t("palettePlugins") : group === "installed" ? t("paletteInstalled") : t("paletteCommands");
    const rows = items.map((item) => {
      const current = index;
      index += 1;
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ResultRow, { id: `atlas-palette-${current}`, item, active: current === active, onHover: () => {
        setActive(current);
      }, onSelect: run }, item.id);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-palette-group", role: "group", "aria-label": title, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { className: "atlas-palette-group-title", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { role: "presentation", children: rows })
    ] }, group);
  }).filter(Boolean);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "atlas-overlay", role: "presentation", onMouseDown: (event) => {
    if (event.target === event.currentTarget) controller.closePalette();
  }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "div",
    {
      ref: dialogRef,
      className: "atlas-palette",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t("quickFind"),
      onKeyDown,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-palette-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconSearch, { size: 16, className: "atlas-palette-search-icon" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              ref: inputRef,
              className: "atlas-palette-input",
              type: "text",
              value: query,
              placeholder: t("palettePlaceholder"),
              "aria-label": t("palettePlaceholder"),
              "aria-autocomplete": "list",
              "aria-controls": "atlas-palette-results",
              "aria-activedescendant": flat.length === 0 ? void 0 : `atlas-palette-${active}`,
              role: "combobox",
              "aria-expanded": "true",
              spellCheck: false,
              autoComplete: "off",
              onChange: (event) => {
                setQuery(event.target.value);
                setActive(0);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "atlas-icon-btn", "aria-label": t("close"), onClick: () => {
            controller.closePalette();
          }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconClose, { size: 13 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { ref: listRef, id: "atlas-palette-results", className: "atlas-palette-results", role: "listbox", "aria-label": t("quickFind"), children: flat.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "atlas-palette-empty", children: deferredQuery.trim() === "" ? t("paletteEmpty") : t("paletteNoResults") }) : groups }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-palette-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("paletteHint") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "atlas-palette-brand", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconCommand, { size: 11 }),
            t("panel")
          ] })
        ] })
      ]
    }
  ) });
}

// src/client/sources.jsx
var import_react5 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
function SourcesDialog({ t, controller, sources, resolveText }) {
  const [draft, setDraft] = (0, import_react5.useState)("");
  const [confirming, setConfirming] = (0, import_react5.useState)(null);
  const inputRef = (0, import_react5.useRef)(null);
  const dialogRef = (0, import_react5.useRef)(null);
  const restoreRef = (0, import_react5.useRef)(null);
  (0, import_react5.useEffect)(() => {
    restoreRef.current = document.activeElement;
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      cancelAnimationFrame(frame);
      const previous = restoreRef.current;
      if (previous !== null && typeof previous.focus === "function") previous.focus();
    };
  }, []);
  (0, import_react5.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (confirming !== null) {
          setConfirming(null);
          return;
        }
        controller.closeSources();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = dialogRef.current?.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])') ?? [];
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [controller, confirming]);
  (0, import_react5.useEffect)(() => {
    const value = draft.trim();
    if (value !== "" && sources.indexes.some((index) => index.url === value)) setDraft("");
  }, [sources.indexes, draft]);
  const submit = (event) => {
    event.preventDefault();
    const value = draft.trim();
    if (value === "") return;
    void controller.addSource(value);
  };
  const ready = sources.status === "ready" && !sources.saving;
  const errorText = sources.error === null ? null : sources.error.kind === "invalid" ? t("sourceInvalid") : sources.error.kind === "duplicate" ? t("sourceDuplicate") : sources.error.kind === "unavailable" ? t("sourceUnavailable") : t("sourceFailed");
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "atlas-overlay", role: "presentation", onMouseDown: (event) => {
    if (event.target === event.currentTarget) controller.closeSources();
  }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { ref: dialogRef, className: "atlas-sources", role: "dialog", "aria-modal": "true", "aria-label": t("sourcesTitle"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-sheet-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-sheet-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-sheet-eyebrow", children: t("openSources") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "atlas-sheet-title", children: t("sourcesTitle") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "atlas-icon-btn", "aria-label": t("close"), onClick: () => {
        controller.closeSources();
      }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconClose, { size: 14 }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "atlas-sheet-body", children: t("sourcesDescription") }),
    sources.indexes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-sources-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "atlas-notice", role: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconInfo, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("noSourcesBody") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
        void controller.addCommunitySource();
      }, disabled: !ready, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconPlus, { size: 13 }),
        t("addCommunity")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "atlas-sheet-note", children: t("communityHint") })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { className: "atlas-source-list", children: sources.indexes.map((index) => {
      const active = sources.selected === index.url;
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { className: "atlas-source-row", "data-active": active ? "true" : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "atlas-source-row-main",
            "aria-current": active ? "true" : void 0,
            "aria-label": t("useSource"),
            disabled: !ready,
            onClick: () => {
              controller.selectSource(index.url);
              controller.closeSources();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-source-radio", "data-on": active ? "true" : void 0, "aria-hidden": "true", children: active ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconCheck, { size: 9 }) : null }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "atlas-source-row-text", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "atlas-source-row-title", children: [
                  indexLabel(index, resolveText),
                  active ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-source-row-active", children: t("currentSource") }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { className: "atlas-source-row-url", children: index.url }),
                index.error === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-source-row-error", children: index.error })
              ] })
            ]
          }
        ),
        confirming === index.url ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "atlas-source-remove-confirm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm atlas-btn-danger", disabled: !ready, onClick: () => {
            setConfirming(null);
            void controller.removeSource(index.url);
          }, children: t("removeSourceNow") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "atlas-icon-btn", "aria-label": t("cancel"), onClick: () => {
            setConfirming(null);
          }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconClose, { size: 12 }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: "atlas-icon-btn atlas-icon-btn-danger",
            "aria-label": t("removeSourceNamed", { url: index.url }),
            title: t("removeSource"),
            disabled: !ready,
            onClick: () => {
              setConfirming(index.url);
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconTrash, { size: 14 })
          }
        )
      ] }, index.url);
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("form", { className: "atlas-source-form", onSubmit: submit, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "input",
        {
          ref: inputRef,
          className: "atlas-spec-input",
          value: draft,
          placeholder: t("sourcePlaceholder"),
          "aria-label": t("sourceUrl"),
          spellCheck: false,
          autoComplete: "off",
          disabled: !ready,
          onChange: (event) => {
            setDraft(event.target.value);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "submit", className: "atlas-btn atlas-btn-primary", disabled: !ready || draft.trim() === "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconPlus, { size: 13 }),
        t("addSource")
      ] })
    ] }),
    sources.status === "ready" ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-source-wait", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "atlas-sheet-note", children: t("sourceWait") }),
      sources.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm", onClick: () => {
        void controller.loadSources();
      }, children: t("retry") }) : null
    ] }),
    errorText === null ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "atlas-form-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconAlert, { size: 13 }),
      sources.error.kind === "not-ready" ? t("sourceWait") : errorText
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "atlas-sheet-note", children: t("communityHint") })
  ] }) });
}

// src/client/diagnostics.jsx
var import_react6 = require("react");

// src/client/clipboard.js
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }
}

// src/client/diagnostics.jsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Value({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dd", { className: "atlas-diagnostics-value", children });
}
function DiagnosticsDialog({ t, controller, sources, onClose }) {
  const [copied, setCopied] = (0, import_react6.useState)(false);
  const data = controller.diagnostics();
  const text = JSON.stringify(data, null, 2);
  (0, import_react6.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const copy = async () => {
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "atlas-overlay", onMouseDown: (event) => {
    if (event.target === event.currentTarget) onClose();
  }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "atlas-diagnostics", role: "dialog", "aria-modal": "true", "aria-labelledby": "atlas-diagnostics-title", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("header", { className: "atlas-diagnostics-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "atlas-diagnostics-title", id: "atlas-diagnostics-title", children: t("diagnosticsTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "atlas-diagnostics-note", children: t("diagnosticsBody") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "atlas-icon-btn", onClick: onClose, "aria-label": t("close"), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(IconClose, { size: 13 }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "atlas-diagnostics-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("dl", { className: "atlas-diagnostics-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Plugin" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Value, { children: [
          data.plugin,
          " \xB7 v",
          data.version
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Panel" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Value, { children: data.panelActive ?? "unknown" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Locale" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Value, { children: data.locale }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Services" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Value, { children: [
          "manager ",
          data.services.pluginManager ? "yes" : "no",
          " \xB7 market ",
          data.services.pluginMarket ? "yes" : "no"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Sources" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Value, { children: [
          data.sources.status,
          " \xB7 ",
          data.sources.count,
          " configured"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Profile" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Value, { children: [
          data.profile.status,
          " \xB7 ",
          data.profile.bundles,
          " bundles \xB7 ",
          data.profile.plugins,
          " plugins"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Catalog" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Value, { children: data.listing === null ? "not loaded" : `${data.listing.status} \xB7 ${data.listing.entries} entries` }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Details" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Value, { children: [
          data.details,
          " cached"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Updates" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Value, { children: data.updates.status }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("dt", { children: "Install" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Value, { children: data.install ?? "idle" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("pre", { className: "atlas-diagnostics-pre", children: text })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("footer", { className: "atlas-diagnostics-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
        controller.profileChanged();
        void controller.sourcesChanged();
      }, children: t("retryLoad") }),
      data.services.pluginMarket ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
        void controller.enableMarket();
      }, disabled: sources.enabling, children: sources.enabling ? t("enablingMarket") : t("enableMarket") }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "atlas-btn", onClick: copy, children: copied ? t("copied") : t("copyDiagnostics") }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: onClose, children: t("close") })
    ] })
  ] }) });
}

// src/client/bulk.jsx
var import_react7 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
function BulkUpdateConfirm({ t, count, onCancel, onConfirm }) {
  (0, import_react7.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "atlas-overlay", onMouseDown: (event) => {
    if (event.target === event.currentTarget) onCancel();
  }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "atlas-confirm", role: "dialog", "aria-modal": "true", "aria-labelledby": "atlas-bulk-title", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "atlas-confirm-title", id: "atlas-bulk-title", children: t("bulkUpdateTitle", { count }) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "atlas-confirm-body", children: t("bulkUpdateBody") }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "atlas-confirm-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "atlas-btn", onClick: onCancel, children: t("cancel") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: onConfirm, children: t("bulkUpdateConfirm") })
    ] })
  ] }) });
}
function BulkUpdateOverlay({ t, controller, bulk, resolveText }) {
  (0, import_react7.useEffect)(() => {
    if (bulk.finished !== true) return void 0;
    const onKey = (event) => {
      if (event.key === "Escape") controller.dismissBulk();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [bulk.finished, controller]);
  const title = bulk.finished === true ? bulk.stopped === true ? t("bulkUpdateStoppedTitle") : t("bulkUpdateFinished") : t("bulkUpdateRunning");
  const current = bulk.current === null ? null : controller.bundle(bulk.current);
  const currentName = current === void 0 || current === null ? bulk.current : bundleTitle(current, resolveText);
  const step = bulk.step === "remove" ? t("updateStepRemove") : bulk.step === "install" ? t("updateStepInstall") : t("updateStepCheck");
  const failures = bulk.failures ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "atlas-overlay", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "atlas-confirm atlas-bulk", role: "dialog", "aria-modal": "true", "aria-labelledby": "atlas-bulk-progress-title", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "atlas-bulk-icon", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AtlasGlyph, { size: 22 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "atlas-confirm-title", id: "atlas-bulk-progress-title", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "atlas-confirm-body", children: t("bulkUpdateProgress", { done: bulk.done, total: bulk.total }) }),
    bulk.finished === true ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "atlas-bulk-current", children: [
      currentName === null ? t("bulkUpdatePreparing") : t("bulkUpdateCurrent", { name: currentName }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "atlas-bulk-step", children: step })
    ] }),
    bulk.stopped === true && bulk.finished !== true ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "atlas-confirm-body", children: t("bulkUpdateStopping") }) : null,
    failures.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "atlas-bulk-failures", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { children: t("bulkUpdateFailures", { count: failures.length }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { children: failures.slice(0, 5).map((failure) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("code", { children: failure.name }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: truncate(failure.message ?? t("errorUnknown"), 160) })
      ] }, failure.name)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "atlas-confirm-actions", children: bulk.finished === true ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
      controller.dismissBulk();
    }, children: t("close") }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "atlas-btn", disabled: bulk.stopped === true, onClick: () => {
      controller.stopBulk();
    }, children: bulk.stopped === true ? t("bulkUpdateStopping") : t("stopAfterCurrent") }) })
  ] }) });
}

// src/client/ui.jsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Section2({ title, children, muted = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "atlas-section", "data-muted": muted ? "true" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "atlas-section-title", children: title }),
    children
  ] });
}
function SkeletonRows({ count = 5 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "atlas-rows atlas-skeleton", "aria-hidden": "true", children: Array.from({ length: count }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "atlas-row atlas-row-skeleton", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-skeleton-block atlas-skeleton-icon" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-skeleton-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-skeleton-block atlas-skeleton-title" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-skeleton-block atlas-skeleton-line" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-skeleton-block atlas-skeleton-short" })
    ] })
  ] }, index)) });
}
function EmptyState({ icon, title, body, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-empty", children: [
    icon === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-empty-icon", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "atlas-empty-title", children: title }),
    body === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "atlas-empty-body", children: body }),
    action === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-empty-action", children: action })
  ] });
}
function SearchField({ value, onChange, placeholder, onClear, t }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-search", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSearch, { size: 14, className: "atlas-search-icon" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "input",
      {
        className: "atlas-search-input",
        type: "search",
        value,
        "aria-label": placeholder,
        placeholder,
        spellCheck: false,
        autoComplete: "off",
        onChange: (event) => {
          onChange(event.target.value);
        },
        onKeyDown: (event) => {
          if (event.key === "Escape" && value !== "") {
            event.stopPropagation();
            onClear();
          }
        }
      }
    ),
    value === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-search-clear", "aria-label": t("clearSearch"), onClick: onClear, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconClose, { size: 11 }) })
  ] });
}
function Segmented({ value, onChange, options, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-segmented", role: "group", "aria-label": label, children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "button",
    {
      type: "button",
      className: "atlas-segmented-item",
      "data-active": value === option.id ? "true" : void 0,
      "aria-pressed": value === option.id,
      onClick: () => {
        onChange(option.id);
      },
      children: option.label
    },
    option.id
  )) });
}
function InstallChip({ t, install, onOpen }) {
  if (install === null) return null;
  const active = ["starting", "running", "applying", "cancelling"].includes(install.phase);
  if (!active) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-install-chip", onClick: onOpen, "aria-label": t("installing"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-spinner", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("installing") })
  ] });
}
function Topbar({ t, controller, lens, listing, profile, updates, updateCount, install, railOpen }) {
  const installedCount = profile.bundles.filter((bundle) => bundle.installed && isListableBundle(bundle)).length;
  const health = healthCounts(profile, updates);
  const counts = {
    discover: listing?.total,
    installed: installedCount,
    health: health.attention > 0 ? health.attention : void 0,
    updates: updateCount > 0 ? updateCount : void 0
  };
  const activeLens = lens;
  const refresh = () => {
    if (lens === "discover") controller.refreshMarket();
    else if (lens === "installed") void controller.loadProfile();
    else if (lens === "health") {
      void controller.loadProfile();
      void controller.checkUpdates();
    } else void controller.checkUpdates();
  };
  const refreshBusy = lens === "updates" || lens === "health" ? updates.status === "loading" : false;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("header", { className: "atlas-topbar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-brand", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AtlasMark, { size: 26 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-brand-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-brand-title", children: t("title") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-brand-subtitle", children: t("subtitle") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("nav", { className: "atlas-lenses", "aria-label": t("title"), children: ["discover", "installed", "health", "updates"].map((id) => {
      const label = id === "discover" ? "lensDiscover" : id === "installed" ? "lensInstalled" : id === "health" ? "lensHealth" : "lensUpdates";
      const count = counts[id];
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "button",
        {
          type: "button",
          className: "atlas-lens",
          "data-active": activeLens === id ? "true" : void 0,
          "aria-pressed": activeLens === id,
          onClick: () => {
            controller.setLens(id);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t(label) }),
            count === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-lens-count", children: count > 999 ? "999+" : count })
          ]
        },
        id
      );
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-top-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(InstallChip, { t, install, onOpen: () => {
        controller.openInstall();
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-quiet atlas-quickfind", onClick: () => {
        controller.openPalette();
      }, "aria-label": t("quickFind"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSearch, { size: 14 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-quickfind-label", children: t("quickFind") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("kbd", { className: "atlas-kbd", children: [
          modifierKey(t),
          " K"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-icon-btn", "aria-label": t("refresh"), title: t("refresh"), onClick: refresh, disabled: refreshBusy, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconRefresh, { size: 15, className: refreshBusy ? "atlas-spin" : void 0 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-primary atlas-add-btn", onClick: () => {
        controller.beginManualInstall();
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 14 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-add-label", children: t("installFromSpec") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-icon-btn atlas-filter-btn",
          "aria-label": t("filters"),
          title: t("filters"),
          "aria-expanded": railOpen,
          onClick: () => {
            controller.toggleRail();
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSliders, { size: 15 })
        }
      )
    ] })
  ] });
}
function Rail({ t, controller, lens, sources, listing, profile, updates, updateCount, preferences, resolveText, profileGroup, setProfileGroup }) {
  const selectedIndex = sources.indexes.find((index) => index.url === sources.selected);
  const categories = listing?.metadata?.categories ?? {};
  const labels = listing?.metadata?.labels ?? {};
  const groups = [
    ["all", t("showAll"), profile.bundles.filter(isListableBundle).length],
    ["active", t("groupActive"), profile.bundles.filter((bundle) => isListableBundle(bundle) && bundleStatus(bundle) === "active").length],
    ["inactive", t("groupInactive"), profile.bundles.filter((bundle) => isListableBundle(bundle) && bundleStatus(bundle) === "inactive").length],
    ["available", t("groupAvailable"), profile.bundles.filter((bundle) => isListableBundle(bundle) && bundleStatus(bundle) === "available").length],
    ["problems", t("groupProblems"), profile.bundles.filter((bundle) => isListableBundle(bundle) && bundleStatus(bundle) === "error").length]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("aside", { className: "atlas-rail", "aria-label": t("filters"), children: [
    lens === "discover" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Section2, { title: t("selectedSource"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-source", onClick: () => {
          controller.openSources();
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-source-mark", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconGrid, { size: 14 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-source-text", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-source-name", children: selectedIndex === void 0 ? t("noSources") : indexLabel(selectedIndex, resolveText) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-source-meta", children: sources.status === "loading" ? t("checking") : t("sourceCount", { count: sources.indexes.length }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconChevronDown, { size: 13, className: "atlas-source-chevron" })
        ] }),
        sources.error === null ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "atlas-rail-error", role: "alert", children: sources.error.kind === "invalid" ? t("sourceInvalid") : sources.error.kind === "duplicate" ? t("sourceDuplicate") : sources.error.kind === "unavailable" ? t("sourceUnavailable") : t("sourceFailed") }),
        sources.indexes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-primary atlas-btn-block", onClick: () => {
          void controller.addCommunitySource();
        }, disabled: sources.status !== "ready" || sources.saving, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 13 }),
          t("addCommunity")
        ] }) : null
      ] }),
      Object.keys(categories).length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Section2, { title: t("categories"), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-nav-list", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-nav-item", "data-active": listing?.query.category === null ? "true" : void 0, "aria-current": listing?.query.category === null ? "true" : void 0, onClick: () => {
          controller.setCategory(null);
        }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("allCategories") }) }),
        Object.entries(categories).map(([id, declaration]) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-nav-item", "data-active": listing?.query.category === id ? "true" : void 0, "aria-current": listing?.query.category === id ? "true" : void 0, onClick: () => {
          controller.setCategory(id);
        }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: resolveText(declaration.title) }) }, id))
      ] }) }),
      Object.keys(labels).length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Section2, { title: t("labels"), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-chips", children: Object.entries(labels).map(([id, declaration]) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-chip",
          "data-active": listing?.query.labels.includes(id) ? "true" : void 0,
          "aria-pressed": listing?.query.labels.includes(id),
          onClick: () => {
            controller.toggleLabel(id);
          },
          children: resolveText(declaration.title)
        },
        id
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Section2, { title: t("favorites"), children: preferences.favorites.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "atlas-rail-muted", children: t("favoritesEmpty") }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-nav-list", children: preferences.favorites.map((name) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-nav-item atlas-nav-item-icon", onClick: () => {
        controller.openFavorite(name);
      }, title: name, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconStar, { size: 12, filled: true }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-ellipsis", children: name })
      ] }, name)) }) }),
      preferences.recent.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Section2, { title: t("recent"), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-nav-list", children: preferences.recent.map((name) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-nav-item atlas-nav-item-compact", onClick: () => {
        controller.openFavorite(name);
      }, title: name, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-ellipsis", children: name }) }, name)) }) })
    ] }) : null,
    lens === "installed" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Section2, { title: t("lensInstalled"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-summary", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-summary-number", children: profile.bundles.filter((bundle) => bundle.installed && isListableBundle(bundle)).length }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-summary-label", children: t("installed") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-nav-list", children: groups.map(([id, label, count]) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-nav-item", "data-active": profileGroup === id ? "true" : void 0, "aria-current": profileGroup === id ? "true" : void 0, onClick: () => {
          setProfileGroup(id);
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-nav-count", children: count })
        ] }, id)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Section2, { title: t("lensUpdates"), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-block", onClick: () => {
        controller.setLens("updates");
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconDownload, { size: 13 }),
        updateCount > 0 ? t("updateAvailable", { count: updateCount }) : t("checkUpdates")
      ] }) })
    ] }) : null,
    lens === "updates" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Section2, { title: t("updatesTitle"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-summary", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-summary-number", children: updateCount }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-summary-label", children: t("update") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-block", onClick: () => {
        void controller.checkUpdates();
      }, disabled: updates.status === "loading", children: [
        updates.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-spinner", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconRefresh, { size: 13 }),
        updates.status === "loading" ? t("checking") : t("checkUpdates")
      ] }),
      updates.checkedAt === null ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "atlas-rail-muted", children: t("checkedAt", { when: formatRelative(updates.checkedAt, controller.language()) }) })
    ] }) }) : null
  ] });
}
function MarketRow({ t, controller, entry, listing, language, selected, favorites, resolveText }) {
  const title = entryTitle(entry, resolveText);
  const description = entryDescription(entry, resolveText);
  const version = presentedVersion(entry);
  const update = updateCandidate(entry);
  const category = entry.metadata?.category === void 0 ? void 0 : listing?.metadata?.categories?.[entry.metadata.category];
  const labelNames = (entry.metadata?.labels ?? []).map((id) => listing?.metadata?.labels?.[id]).filter(Boolean).slice(0, 2).map((declaration) => resolveText(declaration.title));
  const meta = [
    entry.author,
    version === void 0 ? void 0 : `v${version.version}`,
    version === void 0 ? void 0 : formatDate(version.publishTimestamp, language)
  ].filter(Boolean).join(" \xB7 ");
  const isSelected = selected?.kind === "market" && selected.name === entry.name;
  const installed = entry.installation.status !== "not-installed";
  const compatible = version === void 0 || versionCompatible(version);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "atlas-row", "data-selected": isSelected ? "true" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-row-main", onClick: () => {
      controller.select("market", entry.name);
    }, "aria-current": isSelected ? "true" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginIcon, { src: entry.icon, title }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-title-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-title", children: title }),
          installed ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Tag, { tone: entry.installation.status === "update-available" ? "warning" : "success", children: t(entry.installation.status === "update-available" ? "update" : entry.installation.status === "provided" ? "providedByDsh" : entry.installation.status === "different-version" ? "differentVersion" : "installed") }) : null,
          compatible ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Tag, { tone: "warning", children: t("incompatible", { runtime: version.compatibility.runtimeVersion }) })
        ] }),
        description === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-desc", children: truncate(description, 190) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: meta }),
          category === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-meta-sep", children: resolveText(category.title) }),
          labelNames.map((label) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-label", children: label }, label))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-icon-btn atlas-star",
          "data-on": favorites.includes(entry.name) ? "true" : void 0,
          "aria-label": favorites.includes(entry.name) ? t("unfavorite") : t("favorite"),
          "aria-pressed": favorites.includes(entry.name),
          onClick: () => {
            controller.toggleFavorite(entry.name);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconStar, { size: 13, filled: favorites.includes(entry.name) })
        }
      ),
      update !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm atlas-btn-outline", onClick: () => {
        controller.beginUpdate(entry.name, update.version);
      }, children: t("update") }) : installed ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-btn atlas-btn-sm atlas-btn-primary",
          disabled: !compatible,
          title: compatible ? void 0 : t("incompatible", { runtime: version?.compatibility?.runtimeVersion ?? "" }),
          onClick: () => {
            controller.beginInstall(entry.name);
          },
          children: t("install")
        }
      )
    ] })
  ] });
}
function BundleRow({ t, controller, bundle, updates, busy, selected, language, favorites, resolveText }) {
  const title = bundleTitle(bundle, resolveText);
  const description = bundleDescription(bundle, resolveText);
  const status = bundleStatus(bundle);
  const rowBusy = busy[bundle.name] !== void 0;
  const readOnly = bundle.readOnlyReason !== void 0;
  const isSelected = selected?.kind === "installed" && selected.name === bundle.name;
  const update = updates.items[bundle.name];
  const rows = bundle.rows?.length ?? 0;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "atlas-row", "data-selected": isSelected ? "true" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-row-main", onClick: () => {
      controller.select("installed", bundle.name);
    }, "aria-current": isSelected ? "true" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginIcon, { src: bundle.meta?.icon, title }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-title-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-title", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Tag, { tone: status === "active" ? "success" : status === "available" ? "info" : status === "error" ? "error" : "neutral", children: t(statusLabelKey(status)) }),
          update?.status === "listed" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Tag, { tone: "warning", children: t("update") }) : null
        ] }),
        description === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-desc", children: truncate(description, 190) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-mono", children: bundle.name }),
          bundle.version === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
            "v",
            bundle.version
          ] }),
          rows === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("rowCount", { count: rows }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-icon-btn atlas-star",
          "data-on": favorites.includes(bundle.name) ? "true" : void 0,
          "aria-label": favorites.includes(bundle.name) ? t("unfavorite") : t("favorite"),
          "aria-pressed": favorites.includes(bundle.name),
          onClick: () => {
            controller.toggleFavorite(bundle.name);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconStar, { size: 13, filled: favorites.includes(bundle.name) })
        }
      ),
      readOnly ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-note", children: t("managedElsewhere") }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        Switch,
        {
          checked: bundle.enabled,
          disabled: rowBusy,
          label: t("toggleBundle", { name: title }),
          onChange: (enabled) => {
            void controller.setBundleEnabled(bundle.name, enabled);
          }
        }
      )
    ] })
  ] });
}
function UpdateRow({ t, controller, bundle, item, selected, language, resolveText }) {
  const title = bundleTitle(bundle, resolveText);
  const candidate = item?.status === "listed" ? item.candidate : void 0;
  const isSelected = selected?.kind === "installed" && selected.name === bundle.name;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "atlas-row", "data-selected": isSelected ? "true" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-row-main", onClick: () => {
      controller.select("installed", bundle.name);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginIcon, { src: bundle.meta?.icon, title }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-title-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-title", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Tag, { tone: "warning", children: t("update") }),
          candidate === void 0 ? null : isPrerelease(candidate.version) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Tag, { tone: "neutral", children: t("prerelease") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-desc", children: candidate === void 0 ? t("updateCheckFailed") : `${bundle.version ?? "\u2014"} \u2192 ${candidate.version}${candidate.publishedAt === void 0 ? "" : ` \xB7 ${formatIsoDate(candidate.publishedAt, language)}`}` }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-meta", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-mono", children: bundle.name }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-actions", children: candidate === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm atlas-btn-primary", onClick: () => {
      controller.beginUpdate(bundle.name, candidate.version);
    }, children: t("updateNow") }) })
  ] });
}
function ListHead({ t, controller, lens, listing, queryDraft, filterText, sort, category, labels, resolveText, resultCount }) {
  const isDiscover = lens === "discover";
  const searchValue = isDiscover ? queryDraft : filterText;
  const onSearch = (text) => {
    if (isDiscover) controller.setQueryText(text);
    else controller.setFilterText(text);
  };
  const onClearSearch = () => {
    if (isDiscover) controller.clearSearch();
    else controller.setFilterText("");
  };
  const chips = [];
  if (isDiscover && listing !== null) {
    if (category !== null) {
      const declaration = listing.metadata?.categories?.[category];
      chips.push({ key: `category:${category}`, label: declaration === void 0 ? category : resolveText(declaration.title), remove: () => {
        controller.setCategory(null);
      } });
    }
    for (const id of labels) {
      const declaration = listing.metadata?.labels?.[id];
      chips.push({ key: `label:${id}`, label: declaration === void 0 ? id : resolveText(declaration.title), remove: () => {
        controller.toggleLabel(id);
      } });
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-list-head", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-list-tools", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        SearchField,
        {
          value: searchValue,
          placeholder: isDiscover ? t("searchCatalog") : lens === "installed" ? t("searchInstalled") : lens === "health" ? t("searchHealth") : t("searchUpdates"),
          onChange: onSearch,
          onClear: onClearSearch,
          t
        }
      ),
      isDiscover ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        Segmented,
        {
          value: sort,
          onChange: (next) => {
            controller.setSort(next);
          },
          label: t("sortRecommended"),
          options: [{ id: "recommended", label: t("sortRecommended") }, { id: "newest", label: t("sortNewest") }]
        }
      ) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-list-sub", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-list-count", children: isDiscover ? t("resultsCount", { count: resultCount }) : lens === "installed" ? t("installedCount", { count: resultCount }) : lens === "health" ? t("attentionCount", { count: resultCount }) : t("updateAvailable", { count: resultCount }) }),
      chips.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-active-filters", children: [
        chips.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-filter-chip", onClick: chip.remove, children: [
          chip.label,
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconClose, { size: 9 })
        ] }, chip.key)),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-filter-clear", onClick: () => {
          controller.clearFilters();
        }, children: t("clearFilters") })
      ] }),
      isDiscover && listing?.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-inline-loading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-spinner", "aria-hidden": "true" }),
        t("loadingCatalog")
      ] }) : null
    ] })
  ] });
}
function DiscoverList({ t, controller, listing, sources, language, selected, favorites, resolveText, queryDraft, filterText, sort, category, labels }) {
  if (sources.status === "unavailable") {
    const restart = sources.error?.kind === "restart";
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconAlert, { size: 22 }),
        title: t("marketUnavailableTitle"),
        body: restart ? t("marketRestart") : sources.error?.kind === "service" ? sources.error.message : t("marketUnavailableBody"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.enableMarket();
        }, disabled: sources.enabling, children: sources.enabling ? t("enablingMarket") : t("enableMarket") })
      }
    );
  }
  if (sources.status === "loading" && listing === null) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SkeletonRows, {});
  if (sources.status === "error") {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconAlert, { size: 22 }),
        title: t("indexError"),
        body: sources.error?.message ?? t("errorFetchFailed"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.loadSources();
        }, children: t("retry") })
      }
    );
  }
  if (sources.selected === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AtlasGlyph, { size: 30 }),
        title: t("catalogEmpty"),
        body: t("catalogEmptyBody"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-empty-buttons", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
            void controller.addCommunitySource();
          }, disabled: sources.status !== "ready" || sources.saving, children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 13 }),
            t("addCommunity")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
            controller.openSources();
          }, children: t("addSource") })
        ] })
      }
    );
  }
  if (listing === null) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SkeletonRows, {});
  if (listing.status === "loading" && listing.entries.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SkeletonRows, {});
  if (listing.failure !== null) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-list-error", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-error-box", role: "alert", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconAlert, { size: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: listing.failure.message ?? t("errorFetchFailed") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
        controller.retryListing();
      }, children: t("retry") })
    ] });
  }
  if (listing.total === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSearch, { size: 22 }),
        title: t("noResults"),
        body: t("noResultsBody"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          controller.clearFilters();
        }, children: t("clearFilters") })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
    listing.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-progress", "aria-hidden": "true" }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "atlas-rows", "aria-busy": listing.status === "loading", children: listing.entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(MarketRow, { t, controller, entry, listing, language, selected, favorites, resolveText }, entry.name)) }),
    listing.nextOffset === null ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-load-more", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-btn", onClick: () => {
      void controller.loadMore();
    }, disabled: listing.status !== "ready", children: [
      listing.status === "more" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-spinner", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconChevronDown, { size: 13 }),
      listing.status === "more" ? t("loadingMore") : t("loadMore")
    ] }) })
  ] });
}
function InstalledList({ t, controller, profile, updates, busy, language, selected, favorites, resolveText, filterText, profileGroup, setProfileGroup }) {
  const deferred = (0, import_react8.useDeferredValue)(filterText);
  const groups = (0, import_react8.useMemo)(() => {
    const query = deferred.trim().toLowerCase();
    const matches = profile.bundles.filter((bundle) => {
      if (!isListableBundle(bundle)) return false;
      const status = bundleStatus(bundle);
      if (profileGroup === "active" && status !== "active") return false;
      if (profileGroup === "inactive" && status !== "inactive") return false;
      if (profileGroup === "available" && status !== "available") return false;
      if (profileGroup === "problems" && status !== "error") return false;
      if (query === "") return true;
      return bundleHaystack(bundle, resolveText).toLowerCase().includes(query);
    });
    const buckets = { active: [], inactive: [], available: [], problems: [] };
    for (const bundle of matches) {
      const status = bundleStatus(bundle) === "error" ? "problems" : bundleStatus(bundle);
      buckets[status].push(bundle);
    }
    return buckets;
  }, [profile.bundles, profileGroup, deferred, resolveText]);
  if (profile.status === "loading" && profile.bundles.filter(isListableBundle).length === 0) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SkeletonRows, {});
  if (profile.status === "error") {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconAlert, { size: 22 }),
        title: t("profileError"),
        body: profile.error?.message ?? t("errorUnknown"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.loadProfile();
        }, children: t("retry") })
      }
    );
  }
  if (profile.bundles.filter(isListableBundle).length === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AtlasGlyph, { size: 30 }),
        title: t("noInstalled"),
        body: t("noInstalledBody"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          controller.setLens("discover");
        }, children: t("lensDiscover") })
      }
    );
  }
  const total = Object.values(groups).reduce((sum, items) => sum + items.length, 0);
  if (total === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSearch, { size: 22 }),
        title: t("noResults"),
        body: t("noResultsBody"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          controller.setFilterText("");
          setProfileGroup("all");
        }, children: t("clearFilters") })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-groups", children: ["active", "inactive", "available", "problems"].map((group) => {
    const items = groups[group];
    if (items.length === 0) return null;
    const title = group === "active" ? t("groupActive") : group === "inactive" ? t("groupInactive") : group === "available" ? t("groupAvailable") : t("groupProblems");
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "atlas-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { className: "atlas-group-title", children: [
        title,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: items.length })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "atlas-rows", children: items.map((bundle) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(BundleRow, { t, controller, bundle, updates, busy, selected, language, favorites, resolveText }, bundle.name)) })
    ] }, group);
  }) });
}
function HealthCard({ label, value, tone, hint }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-health-card", "data-tone": tone, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-health-value", children: value }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-health-label", children: label }),
    hint === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-health-hint", children: hint })
  ] });
}
function healthIssueLabel(issue, t) {
  switch (issue.kind) {
    case "error":
      return t("issueError");
    case "missing":
      return t("issueMissing");
    case "disabled":
      return t("issueDisabled");
    case "update":
      return t("issueUpdate");
    case "update-error":
      return t("issueUpdateError");
    case "row-failed":
      return t("issueRowFailed");
    default:
      return issue.kind;
  }
}
function HealthRow({ t, controller, bundle, issues, busy, bulk, selected, resolveText, onRestart }) {
  const title = bundleTitle(bundle, resolveText);
  const status = bundleStatus(bundle);
  const rowBusy = busy[bundle.name] !== void 0 || bulk !== null;
  const readOnly = bundle.readOnlyReason !== void 0;
  const isSelected = selected?.kind === "installed" && selected.name === bundle.name;
  const updateIssue = issues.find((issue) => issue.kind === "update");
  const updateErrorIssue = issues.find((issue) => issue.kind === "update-error");
  const disabledIssue = issues.find((issue) => issue.kind === "disabled");
  const errorIssue = issues.find((issue) => issue.kind === "error" || issue.kind === "missing");
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "atlas-health-row", "data-selected": isSelected ? "true" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "atlas-health-main", onClick: () => {
      controller.select("installed", bundle.name);
    }, "aria-current": isSelected ? "true" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginIcon, { src: bundle.meta?.icon, title }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-health-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-health-title-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-health-title", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Tag, { tone: status === "active" ? "success" : status === "error" ? "error" : "neutral", children: t(statusLabelKey(status)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-health-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-mono", children: bundle.name }),
          bundle.version === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
            "v",
            bundle.version
          ] }),
          readOnly ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("managedElsewhere") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-health-issues", children: issues.map((issue) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-health-issue", "data-kind": issue.kind, children: [
          healthIssueLabel(issue, t),
          issue.rowId === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("code", { className: "atlas-health-rowid", children: issue.rowId }),
          issue.detail === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-health-detail", children: truncate(issue.detail, 120) }),
          issue.candidate === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-health-detail", children: issue.candidate.version })
        ] }, `${issue.kind}:${issue.rowId ?? ""}`)) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-health-actions", children: [
      updateIssue?.candidate === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm atlas-btn-primary", disabled: rowBusy, onClick: () => {
        controller.beginUpdate(bundle.name, updateIssue.candidate.version);
      }, children: t("updateNow") }),
      disabledIssue === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm", disabled: readOnly || rowBusy, onClick: () => {
        void controller.setBundleEnabled(bundle.name, true);
      }, children: t("enable") }),
      errorIssue === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm", disabled: rowBusy, onClick: () => {
        controller.select("installed", bundle.name);
      }, children: t("openDetails") }),
      errorIssue === void 0 || disabledIssue !== void 0 || readOnly || bundle.name === "dsh-plugin-atlas" ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm atlas-btn-quiet", disabled: rowBusy, onClick: () => {
        onRestart(bundle);
      }, children: t("restart") }),
      updateErrorIssue === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm", disabled: rowBusy, onClick: () => {
        void controller.checkUpdates();
      }, children: t("retry") })
    ] })
  ] });
}
function RestartConfirm({ t, controller, target, busy, resolveText, onCancel, onDone }) {
  (0, import_react8.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape" && !busy) onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);
  const title = bundleTitle(target, resolveText);
  const confirm = async () => {
    if (busy) return;
    await controller.restartBundle(target.name);
    onDone();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-overlay", onMouseDown: (event) => {
    if (!busy && event.target === event.currentTarget) onCancel();
  }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "atlas-confirm", role: "dialog", "aria-modal": "true", "aria-labelledby": "atlas-restart-title", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "atlas-confirm-title", id: "atlas-restart-title", children: t("restartTitle", { name: title }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "atlas-confirm-body", children: t("restartBody") }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-confirm-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn", onClick: onCancel, disabled: busy, children: t("cancel") }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
        void confirm();
      }, disabled: busy, children: busy ? t("restarting") : t("restart") })
    ] })
  ] }) });
}
function HealthList({ t, controller, profile, updates, busy, bulk, language, selected, resolveText, filterText }) {
  const [copied, setCopied] = (0, import_react8.useState)(false);
  const [restartTarget, setRestartTarget] = (0, import_react8.useState)(null);
  const [bulkConfirm, setBulkConfirm] = (0, import_react8.useState)(false);
  const batchTargets = controller.batchUpdateTargets();
  const counts = healthCounts(profile, updates);
  const entries = healthEntries(profile, updates);
  const query = filterText.trim().toLowerCase();
  const visible = query === "" ? entries : entries.filter(({ bundle }) => bundleHaystack(bundle, resolveText).toLowerCase().includes(query));
  const copy = async () => {
    const ok = await copyText(controller.healthReport());
    if (!ok) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  if (profile.status === "loading" && profile.bundles.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SkeletonRows, {});
  if (profile.status === "error") {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconAlert, { size: 22 }),
        title: t("profileError"),
        body: profile.error?.message ?? t("errorUnknown"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.loadProfile();
        }, children: t("retry") })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-health", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "atlas-health-summary", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HealthCard, { label: t("healthActive"), value: counts.active, tone: "success" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HealthCard, { label: t("healthDisabled"), value: counts.disabled, tone: "neutral" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        HealthCard,
        {
          label: t("healthProblems"),
          value: counts.problems,
          tone: counts.problems > 0 ? "error" : "neutral",
          hint: counts.rowProblems > 0 ? t("healthRows", { count: counts.rowProblems }) : void 0
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HealthCard, { label: t("healthUpdates"), value: counts.updates, tone: counts.updates > 0 ? "warning" : "neutral" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-health-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-sm", onClick: copy, children: copied ? t("copied") : t("copyHealthReport") }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-btn atlas-btn-sm",
          disabled: counts.disabled === 0 || bulk !== null,
          onClick: () => {
            void controller.enableDisabledUserBundles();
          },
          children: bulk?.kind === "enable" ? t("bulkEnabling", { done: bulk.done, total: bulk.total }) : t("enableDisabled", { count: counts.disabled })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "atlas-btn atlas-btn-sm atlas-btn-primary",
          disabled: batchTargets.length === 0 || bulk !== null || controller.state.update !== null,
          onClick: () => {
            setBulkConfirm(true);
          },
          children: t("bulkUpdateAll", { count: batchTargets.length })
        }
      )
    ] }),
    entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AtlasGlyph, { size: 30 }),
        title: t("healthAllGood"),
        body: t("healthAllGoodBody"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          controller.setLens("installed");
        }, children: t("lensInstalled") })
      }
    ) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSearch, { size: 22 }),
        title: t("noResults"),
        body: t("noResultsBody"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          controller.setFilterText("");
        }, children: t("clearFilters") })
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "atlas-rows atlas-health-rows", children: visible.map(({ bundle, issues }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HealthRow, { t, controller, bundle, issues, busy, bulk, selected, resolveText, onRestart: setRestartTarget }, bundle.name)) }),
    restartTarget === null ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      RestartConfirm,
      {
        t,
        controller,
        target: restartTarget,
        busy: busy[restartTarget.name] !== void 0,
        resolveText,
        onCancel: () => setRestartTarget(null),
        onDone: () => setRestartTarget(null)
      }
    ),
    bulkConfirm ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      BulkUpdateConfirm,
      {
        t,
        count: batchTargets.length,
        onCancel: () => setBulkConfirm(false),
        onConfirm: () => {
          setBulkConfirm(false);
          void controller.updateAll();
        }
      }
    ) : null
  ] });
}
function UpdatesList({ t, controller, profile, updates, bulk, language, selected, resolveText, filterText }) {
  const deferred = (0, import_react8.useDeferredValue)(filterText);
  const [bulkConfirm, setBulkConfirm] = (0, import_react8.useState)(false);
  const batchTargets = controller.batchUpdateTargets();
  const targets = controller.updateTargets();
  const items = updates.items;
  const query = deferred.trim().toLowerCase();
  const withUpdates = profile.bundles.filter((bundle) => {
    const item = items[bundle.name];
    if (item?.status !== "listed") return false;
    if (query !== "") return bundleHaystack(bundle, resolveText).toLowerCase().includes(query);
    return true;
  });
  const failures = profile.bundles.filter((bundle) => {
    const item = items[bundle.name];
    if (item?.status !== "error") return false;
    if (query !== "") return bundleHaystack(bundle, resolveText).toLowerCase().includes(query);
    return true;
  });
  if (updates.status === "error") {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconAlert, { size: 22 }),
        title: t("updatesUnavailable"),
        body: updates.error?.message ?? t("errorUnknown"),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: () => {
          void controller.checkUpdates();
        }, children: t("retry") })
      }
    );
  }
  if (updates.status === "loading" && Object.keys(items).length === 0) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SkeletonRows, {});
  if (targets.length === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(EmptyState, { icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconDownload, { size: 22 }), title: t("noUpdateTargets"), body: t("gitUpdateHint") });
  }
  if (withUpdates.length === 0 && failures.length === 0 && updates.status === "ready") {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      EmptyState,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconStar, { size: 22, filled: true }),
        title: t("updatesEmpty"),
        body: t("updatesEmptyBody", { count: String(updates.checkedCount ?? targets.length) }),
        action: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-btn", onClick: () => {
          void controller.checkUpdates();
        }, children: t("checkUpdates") })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-updates", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-updates-toolbar", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "button",
      {
        type: "button",
        className: "atlas-btn atlas-btn-sm atlas-btn-primary",
        disabled: batchTargets.length === 0 || bulk !== null || controller.state.update !== null,
        onClick: () => {
          setBulkConfirm(true);
        },
        children: t("bulkUpdateAll", { count: batchTargets.length })
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-groups", children: [
      withUpdates.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "atlas-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "atlas-group-title", children: t("updateAvailable", { count: withUpdates.length }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "atlas-rows", children: withUpdates.map((bundle) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(UpdateRow, { t, controller, bundle, item: items[bundle.name], selected, language, resolveText }, bundle.name)) })
      ] }),
      failures.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "atlas-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { className: "atlas-group-title", children: [
          t("updateCheckFailed"),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: failures.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "atlas-rows", children: failures.map((bundle) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { className: "atlas-row atlas-row-error", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-main atlas-row-main-static", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginIcon, { src: bundle.meta?.icon, title: bundleTitle(bundle, resolveText) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-row-text", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-title", children: bundleTitle(bundle, resolveText) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-row-desc", children: items[bundle.name]?.failure?.message ?? t("errorUnknown") })
          ] })
        ] }) }, bundle.name)) })
      ] })
    ] }),
    bulkConfirm ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      BulkUpdateConfirm,
      {
        t,
        count: batchTargets.length,
        onCancel: () => setBulkConfirm(false),
        onConfirm: () => {
          setBulkConfirm(false);
          void controller.updateAll();
        }
      }
    ) : null
  ] });
}
function ListPane({ t, controller, lens, sources, listing, profile, updates, busy, bulk, queryDraft, filterText, sort, category, labels, language, selected, favorites, resolveText, profileGroup, setProfileGroup }) {
  const installedCount = profile.bundles.filter((bundle) => bundle.installed).length;
  const onListKeyDown = (event) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    if (!(event.target instanceof HTMLElement) || !event.target.classList.contains("atlas-row-main")) return;
    const rows = Array.from(event.currentTarget.querySelectorAll(".atlas-row-main"));
    const index = rows.indexOf(event.target);
    if (index < 0) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? rows.length - 1 : event.key === "ArrowDown" ? Math.min(rows.length - 1, index + 1) : Math.max(0, index - 1);
    rows[next]?.focus();
  };
  const resultCount = lens === "discover" ? listing?.total ?? 0 : lens === "installed" ? installedCount : lens === "health" ? healthCounts(profile, updates).attention : Object.values(updates.items).filter((item) => item.status === "listed").length;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("main", { className: "atlas-list-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      ListHead,
      {
        t,
        controller,
        lens,
        listing,
        queryDraft,
        filterText,
        sort,
        category,
        labels,
        resolveText,
        resultCount
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-list-scroll", onKeyDown: onListKeyDown, children: lens === "discover" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DiscoverList, { t, controller, listing, sources, language, selected, favorites, resolveText, queryDraft, filterText, sort, category, labels }) : lens === "installed" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(InstalledList, { t, controller, profile, updates, busy, language, selected, favorites, resolveText, filterText, profileGroup, setProfileGroup }) : lens === "health" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HealthList, { t, controller, profile, updates, busy, bulk, language, selected, resolveText, filterText }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(UpdatesList, { t, controller, profile, updates, bulk, language, selected, resolveText, filterText }) })
  ] });
}
function Statusbar({ t, lens, listing, profile, updates, sources, resolveText, language, onDiagnostics }) {
  const listable = profile.bundles.filter(isListableBundle);
  const installed = listable.filter((bundle) => bundle.installed).length;
  const active = listable.filter((bundle) => bundleStatus(bundle) === "active").length;
  const updateCount = Object.values(updates.items).filter((item) => item.status === "listed").length;
  const selectedIndex = sources.indexes.find((index) => index.url === sources.selected);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("footer", { className: "atlas-statusbar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-status-left", children: lens === "discover" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("resultsCount", { count: listing?.total ?? 0 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-status-sep", children: "\xB7" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("profileCount", { installed, active }) }),
      updateCount === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-status-sep", children: "\xB7" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("updateAvailable", { count: updateCount }) })
      ] })
    ] }) : lens === "installed" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("profileCount", { installed, active }) }) : lens === "health" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("attentionCount", { count: healthCounts(profile, updates).attention }) }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("updateAvailable", { count: updateCount }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "atlas-status-right", children: [
      lens === "discover" && listing?.fetchedAt !== void 0 && listing?.fetchedAt !== null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("lastUpdated", { when: formatRelative(listing.fetchedAt, language) }) }) : null,
      lens === "updates" && updates.checkedAt !== null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("checkedAt", { when: formatRelative(updates.checkedAt, language) }) }) : null,
      lens === "installed" || selectedIndex === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-status-source", children: resolveText(selectedIndex.title ?? selectedIndex.url) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "atlas-status-diagnostics", onClick: onDiagnostics, children: t("diagnostics") }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("managedBy") })
    ] })
  ] });
}
function AtlasPanel(props) {
  const { t, controller, resolveText } = props;
  const lens = props.useAtlas((state) => state.lens);
  const sources = props.useAtlas((state) => state.sources);
  const listing = props.useAtlas((state) => state.listing);
  const profile = props.useAtlas((state) => state.profile);
  const updates = props.useAtlas((state) => state.updates);
  const selected = props.useAtlas((state) => state.selected);
  const install = props.useAtlas((state) => state.install);
  const installOpen = props.useAtlas((state) => state.installOpen);
  const update = props.useAtlas((state) => state.update);
  const paletteOpen = props.useAtlas((state) => state.paletteOpen);
  const sourcesOpen = props.useAtlas((state) => state.sourcesOpen);
  const inspectorOpen = props.useAtlas((state) => state.inspectorOpen);
  const railOpen = props.useAtlas((state) => state.railOpen);
  const queryDraft = props.useAtlas((state) => state.queryDraft);
  const filterText = props.useAtlas((state) => state.filterText);
  const sort = props.useAtlas((state) => state.sort);
  const category = props.useAtlas((state) => state.category);
  const labels = props.useAtlas((state) => state.labels);
  const preferences = props.useAtlas((state) => state.preferences);
  const busy = props.useAtlas((state) => state.busy);
  const details = props.useAtlas((state) => state.details);
  const bulk = props.useAtlas((state) => state.bulk);
  const updateCount = (0, import_react8.useMemo)(() => Object.values(updates.items).filter((item) => item.status === "listed").length, [updates.items]);
  const language = props.useLocale((state) => state.active);
  const [profileGroup, setProfileGroup] = (0, import_react8.useState)("all");
  const [diagnosticsOpen, setDiagnosticsOpen] = (0, import_react8.useState)(false);
  const hasUpdate = update !== null;
  (0, import_react8.useEffect)(() => {
    controller.boot();
  }, [controller]);
  (0, import_react8.useEffect)(() => {
    if (lens !== "installed" && profileGroup !== "all") setProfileGroup("all");
  }, [lens, profileGroup]);
  (0, import_react8.useEffect)(() => {
    if (selected === null) return;
    controller.ensureDetail(selected.kind, selected.name, language);
  }, [controller, selected, language, listing?.fetchedAt, profile.bundles]);
  (0, import_react8.useEffect)(() => {
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      if (paletteOpen || sourcesOpen || installOpen || hasUpdate) return;
      const narrow = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 1140px)").matches;
      if (!narrow) return;
      if (railOpen) {
        controller.toggleRail(false);
        return;
      }
      if (inspectorOpen) controller.closeInspector();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [paletteOpen, sourcesOpen, installOpen, hasUpdate, railOpen, inspectorOpen, controller]);
  (0, import_react8.useEffect)(() => {
    if (!inspectorOpen) return void 0;
    const narrow = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 1140px)").matches;
    if (!narrow || installOpen || hasUpdate) return void 0;
    const frame = requestAnimationFrame(() => {
      document.querySelector(".atlas-inspector-close")?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [inspectorOpen, selected, installOpen, hasUpdate]);
  (0, import_react8.useEffect)(() => {
    if (!railOpen) return void 0;
    const narrow = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 880px)").matches;
    if (!narrow) return void 0;
    const frame = requestAnimationFrame(() => {
      document.querySelector(".atlas-rail .atlas-source, .atlas-rail .atlas-nav-item")?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [railOpen]);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-root", "data-atlas-root": true, "data-rail-open": railOpen ? "true" : void 0, "data-inspector-open": inspectorOpen ? "true" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Topbar, { t, controller, lens, listing, profile, updates, updateCount, install, railOpen }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "atlas-workspace", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "atlas-backdrop", "aria-hidden": "true", onClick: () => {
        controller.toggleRail(false);
        controller.closeInspector();
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        Rail,
        {
          t,
          controller,
          lens,
          sources,
          listing,
          profile,
          updates,
          updateCount,
          preferences,
          resolveText,
          profileGroup,
          setProfileGroup
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        ListPane,
        {
          t,
          controller,
          lens,
          sources,
          listing,
          profile,
          updates,
          busy,
          queryDraft,
          filterText,
          sort,
          category,
          labels,
          language,
          bulk,
          selected,
          favorites: preferences.favorites,
          resolveText,
          profileGroup,
          setProfileGroup
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        AtlasInspector,
        {
          t,
          controller,
          lens,
          sources,
          listing,
          profile,
          updates,
          selected,
          install,
          installOpen,
          update,
          language,
          resolveText,
          preferences,
          details,
          onClose: () => {
            controller.closeInspector();
          },
          busy
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Statusbar, { t, lens, listing, profile, updates, sources, resolveText, language, onDiagnostics: () => setDiagnosticsOpen(true) }),
    paletteOpen ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AtlasPalette, { t, controller, listing, profile, preferences, resolveText, language }) : null,
    sourcesOpen ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SourcesDialog, { t, controller, sources, resolveText }) : null,
    diagnosticsOpen ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DiagnosticsDialog, { t, controller, sources, onClose: () => setDiagnosticsOpen(false) }) : null,
    bulk?.kind === "update" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(BulkUpdateOverlay, { t, controller, bulk, resolveText }) : null
  ] });
}
function AtlasPanelIcon({ size = 18, active = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AtlasGlyph, { size, active });
}

// src/client/toast.jsx
var import_react9 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var ACTIVE = ["starting", "running", "applying", "cancelling"];
function toneIcon(tone) {
  if (tone === "success") return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconCheck, { size: 14 });
  if (tone === "error") return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconAlert, { size: 14 });
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconInfo, { size: 14 });
}
function AtlasToast({ t, controller, useAtlas }) {
  const toast = useAtlas((state) => state.toast);
  const install = useAtlas((state) => state.install);
  const installOpen = useAtlas((state) => state.installOpen);
  const activeInstall = install !== null && ACTIVE.includes(install.phase) ? install : null;
  (0, import_react9.useEffect)(() => {
    if (toast === null || toast.tone !== "success") return void 0;
    const timer = setTimeout(() => {
      controller.dismissToast();
    }, 6e3);
    return () => {
      clearTimeout(timer);
    };
  }, [toast, controller]);
  let announcement = "";
  let card = null;
  if (activeInstall !== null) {
    const name = activeInstall.subject?.title === void 0 ? activeInstall.subject?.name ?? "" : controller.resolveText(activeInstall.subject.title);
    const phase = activeInstall.phase === "applying" ? t("installPhaseApplying") : activeInstall.phase === "cancelling" ? t("installPhaseCancelling") : t("installPhaseInstalling");
    announcement = `${t("toastInstalling", { name })} ${phase}`;
    card = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "atlas-toast", "data-tone": "progress", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-icon", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-spinner", "aria-hidden": "true" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "atlas-toast-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-title", children: t("toastInstalling", { name }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-detail", children: phase })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "atlas-toast-action", onClick: () => {
        controller.openInstall();
      }, children: t("toastAction") })
    ] });
  } else if (toast !== null) {
    announcement = t(toast.textKey, toast.params);
    card = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "atlas-toast", "data-tone": toast.tone, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-icon", children: toneIcon(toast.tone) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "atlas-toast-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-title", children: t(toast.textKey, toast.params) }),
        toast.detail === null || toast.detail === void 0 || toast.detail === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-detail", children: toast.detail }),
        toast.hint === "restart" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-detail", children: t("toastRestart") }) : null,
        toast.hint === "overridden" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-toast-detail", children: t("overriddenHint") }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "atlas-toast-controls", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "atlas-toast-action", onClick: () => {
          controller.openToast();
        }, children: t("toastAction") }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "atlas-toast-close", "aria-label": t("toastDismiss"), onClick: () => {
          controller.dismissToast();
        }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconClose, { size: 11 }) })
      ] })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "atlas-toast-layer", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "atlas-sr-only", role: "status", "aria-live": "polite", children: announcement }),
    card
  ] });
}

// src/client/boundary.jsx
var import_react10 = __toESM(require("react"), 1);
var import_jsx_runtime10 = require("react/jsx-runtime");
var AtlasBoundary = class extends import_react10.default.Component {
  state = { error: null, info: null, copied: false };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    this.setState({ info });
    console.error("[plugin-atlas] workbench crashed", error, info);
  }
  retry = () => {
    this.setState({ error: null, info: null, copied: false });
  };
  copy = async () => {
    const copied = await copyText(JSON.stringify(this.report(), null, 2));
    if (!copied) return;
    this.setState({ copied: true });
    setTimeout(() => {
      if (!this.unmounted) this.setState({ copied: false });
    }, 1600);
  };
  componentWillUnmount() {
    this.unmounted = true;
  }
  report() {
    const { error, info } = this.state;
    return {
      plugin: PLUGIN_ID,
      version: VERSION,
      message: String(error?.message ?? error ?? "unknown error"),
      stack: String(error?.stack ?? ""),
      componentStack: String(info?.componentStack ?? ""),
      location: typeof window === "undefined" ? "" : window.location.href,
      userAgent: typeof navigator === "undefined" ? "" : navigator.userAgent
    };
  }
  render() {
    if (this.state.error === null) return this.props.children;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CrashFallback, { t: this.props.t, report: this.report(), copied: this.state.copied, onRetry: this.retry, onCopy: this.copy });
  }
};
function CrashFallback({ t, report, copied, onRetry, onCopy }) {
  const label = (key) => typeof t === "function" ? t(key) : key;
  const details = [report.stack, report.componentStack].filter(Boolean).join("\n\n").slice(0, 6e3);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "atlas-root", "data-atlas-crash": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "atlas-crash", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "atlas-crash-card", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "atlas-crash-icon", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AtlasGlyph, { size: 22 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { className: "atlas-crash-title", children: label("crashTitle") }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "atlas-crash-body", children: label("crashBody") }),
    details === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("pre", { className: "atlas-crash-stack", children: details }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "atlas-crash-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: onRetry, children: label("retry") }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "atlas-btn", onClick: onCopy, children: copied ? label("copied") : label("copyDiagnostics") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "atlas-crash-meta", children: [
      PLUGIN_ID,
      " \xB7 v",
      VERSION
    ] })
  ] }) }) });
}

// src/client/locale.js
var NS = "pluginAtlas";
var en = {
  panel: "Plugin Atlas",
  openWorkbench: "Open workbench",
  openWorkbenchTitle: "Open the Plugin Atlas workbench",
  openWorkbenchBody: "Discover, install, and manage plugins in one three-pane workspace.",
  diagnostics: "Diagnostics",
  lensHealth: "Health",
  searchHealth: "Search installed plugins",
  attentionCount: "{count} need attention",
  healthActive: "Active",
  healthDisabled: "Disabled user",
  healthProblems: "Problems",
  healthUpdates: "Updates",
  healthAllGood: "Everything is healthy",
  healthAllGoodBody: "No errors, missing packages, disabled user plugins, or updates need attention.",
  copyHealthReport: "Copy health report",
  enableDisabled: "Enable all disabled ({count})",
  bulkEnabling: "Enabling {done}/{total}\u2026",
  toastBulkEnabled: "{count} plugins enabled",
  toastBulkEnableFailed: "Enabled {done}; {failed} failed",
  issueError: "Failed",
  issueMissing: "Files missing",
  issueDisabled: "Disabled",
  issueUpdate: "Update available",
  issueUpdateError: "Update check failed",
  issueRowFailed: "Row failed",
  healthRows: "{count} row issues",
  restart: "Restart",
  restarting: "Restarting\u2026",
  restartTitle: "Restart {name}?",
  restartBody: "This disables and enables the plugin. It may briefly interrupt the plugin and reload the profile; if re-enabling fails, the plugin stays disabled.",
  toastRestarted: "{name} restarted",
  toastRestartFailed: "Could not restart {name}",
  toastRestartNeedsDSH: "This profile applies changes only at startup; restart DSH instead.",
  toastRestartEnableFailed: "{name} was disabled, but re-enabling it failed. Enable it from Installed.",
  toastRestartSelf: "The workbench cannot restart itself. Restart Plugin Atlas from the Plugins page.",
  bulkUpdateAll: "Update all ({count})",
  bulkUpdateTitle: "Update {count} plugins?",
  bulkUpdateBody: "Each plugin updates one at a time. The profile may reload or need a DSH restart; a failure does not stop the rest.",
  bulkUpdateConfirm: "Update all",
  bulkUpdateRunning: "Updating plugins",
  bulkUpdateFinished: "Updates finished",
  bulkUpdateStoppedTitle: "Updates stopped",
  bulkUpdateProgress: "{done}/{total} done",
  bulkUpdateCurrent: "Updating {name}",
  bulkUpdatePreparing: "Preparing\u2026",
  stopAfterCurrent: "Stop after this",
  bulkUpdateStopping: "Stopping after the current plugin\u2026",
  bulkUpdateFailures: "{count} failed",
  toastBulkUpdated: "{count} plugins updated",
  toastBulkUpdateFailed: "Updated {done}; {failed} failed",
  openDetails: "Details",
  enable: "Enable",
  diagnosticsTitle: "Plugin Atlas diagnostics",
  diagnosticsBody: "A read-only snapshot of the panel, services, sources, and last read.",
  retryLoad: "Reload data",
  copyDiagnostics: "Copy diagnostics",
  marketUnavailableTitle: "Custom plugin indexes is not enabled",
  marketUnavailableBody: "Plugin Atlas uses the official plugin market. Enable Custom plugin indexes to browse connected catalogs; installed plugins still work.",
  enableMarket: "Enable and retry",
  enablingMarket: "Enabling\u2026",
  marketRestart: "Enabled. If Discover is still empty, restart DSH once.",
  crashTitle: "The workbench failed to load",
  crashBody: "An unexpected error stopped this panel. Retry, or copy diagnostics and report it.",
  title: "Plugin Atlas",
  subtitle: "One calm place for every plugin.",
  lensDiscover: "Discover",
  lensInstalled: "Installed",
  lensUpdates: "Updates",
  quickFind: "Quick find",
  quickFindHint: "Search plugins and commands",
  refresh: "Refresh",
  refreshMarket: "Refresh catalog",
  installFromSpec: "Install from spec",
  manageSources: "Manage sources",
  close: "Close",
  cancel: "Cancel",
  retry: "Retry",
  back: "Back",
  open: "Open",
  copy: "Copy",
  copied: "Copied",
  clearFilters: "Clear filters",
  clearSearch: "Clear search",
  filters: "Filters",
  sourcesTitle: "Market sources",
  sourcesDescription: "Atlas reads the plugin market indexes configured in this profile. Add the community catalog, or point Atlas at an index you trust.",
  sourcePlaceholder: "https://example.com/index.json",
  sourceUrl: "Index URL",
  addSource: "Add source",
  addCommunity: "Add community catalog",
  communityHint: "The public dsh-plugin-catalog index, served by jsDelivr. Atlas never installs anything from an index without your confirmation.",
  removeSource: "Remove source",
  removeSourceNamed: "Remove source {url}",
  noSources: "No market source yet",
  noSourcesBody: "Atlas still lists your installed plugins and the Official catalog. Add a community index to discover more.",
  sourceInvalid: "Enter a valid http(s) URL.",
  sourceDuplicate: "That URL is already configured.",
  sourceUnavailable: "This profile does not expose plugin market settings.",
  sourceFailed: "The source could not be saved.",
  sourceWait: "Wait for the source list to finish loading.",
  sourceCount: "{count} sources",
  selectedSource: "Source",
  useSource: "Use this source",
  confirmRemoveSource: "Remove {url}?",
  removeSourceNow: "Remove",
  currentSource: "Active",
  indexError: "The index could not be read.",
  searchCatalog: "Search the catalog",
  searchInstalled: "Filter installed plugins",
  searchUpdates: "Filter updates",
  allCategories: "All",
  categories: "Categories",
  labels: "Labels",
  favorites: "Favorites",
  favoritesOnly: "Favorites only",
  recent: "Recently viewed",
  sortRecommended: "Recommended",
  sortNewest: "Newest",
  resultsCount: "{count} plugins",
  loadingCatalog: "Reading the index\u2026",
  noResults: "No plugins match this search.",
  noResultsBody: "Try a shorter query, another category, or clear the filters.",
  loadMore: "Load more",
  loadingMore: "Loading\u2026",
  catalogEmpty: "Add a catalog to start exploring.",
  catalogEmptyBody: "Atlas can read any DSH plugin market index. The community catalog lists thousands of plugins.",
  openSources: "Market sources",
  favoritesEmpty: "No favorites yet. Star a plugin to keep it here.",
  updatesOnly: "Updates",
  lastUpdated: "Index read {when}",
  indexFresh: "Up to date",
  marketUnavailable: "Market browsing is unavailable.",
  marketUnavailableBody: "This connection can manage installed plugins but cannot read a plugin market index.",
  selectHint: "Select a plugin to inspect it.",
  selectHintBody: "Or press {kbd} K to jump to anything.",
  install: "Install",
  installAndEnable: "Install and enable",
  installing: "Installing\u2026",
  installed: "Installed",
  update: "Update",
  updateTo: "Update to {version}",
  available: "Available",
  enabled: "Enabled",
  disabled: "Disabled",
  active: "Active",
  inactive: "Inactive",
  restartRequired: "Restart required",
  overridden: "Overridden",
  overriddenHint: "A higher-priority profile layer overrides it.",
  failed: "Failed",
  version: "Version",
  latest: "Latest",
  published: "Published",
  author: "Author",
  category: "Category",
  source: "Source",
  repository: "Repository",
  homepage: "Homepage",
  packageName: "Package",
  facts: "Details",
  details: "Plugin details",
  about: "About",
  readmeUnavailable: "No long description was found.",
  versions: "Versions",
  versionCount: "{count} versions",
  compatible: "Compatible",
  incompatible: "Needs DSH {runtime}",
  prerelease: "Pre-release",
  installedVersion: "Installed",
  openInPlugins: "Open in Plugins",
  favorite: "Add to favorites",
  unfavorite: "Remove from favorites",
  favoriteShort: "Favorite",
  viewSource: "View source",
  viewHomepage: "View homepage",
  loadDetail: "Reading description\u2026",
  detailFailed: "The description could not be read.",
  detailTooLarge: "The description is too large to show.",
  detailNetwork: "The description could not be downloaded.",
  detailDenied: "The Host denied reading this description.",
  detailGitUnavailable: "The repository could not be read.",
  detailInvalid: "The description is malformed.",
  detailTruncated: "The description is long; only the first part is shown.",
  showLess: "Show less",
  showMore: "Show more",
  packageSpec: "Package spec",
  openExternal: "Open in a new tab",
  profileLoading: "Reading the profile\u2026",
  profileError: "The profile could not be read.",
  groupActive: "Active",
  groupInactive: "Inactive",
  groupAvailable: "Available from DSH",
  groupProblems: "Needs attention",
  rows: "Parts",
  rowCount: "{count} parts",
  toggleBundle: "Toggle {name}",
  toggleRow: "Toggle part {name}",
  managedElsewhere: "Managed by another layer",
  unaddressable: "Cannot be switched here",
  rowPhaseActive: "Running",
  rowPhaseFailed: "Failed to start",
  rowPhasePending: "Starting\u2026",
  rowPhaseLoading: "Loading\u2026",
  rowPhaseUnloading: "Stopping\u2026",
  rowPhaseIdle: "Idle",
  remove: "Uninstall",
  removeTitle: "Uninstall {name}?",
  removeBody: "This removes the package from this profile and unloads its plugins. If removal fails, the manager restores the previous files.",
  confirmRemove: "Uninstall",
  removing: "Uninstalling\u2026",
  noInstalled: "No plugins installed yet.",
  noInstalledBody: "Discover a plugin, or install one from a spec.",
  availableHint: "Shipped with DSH, not enabled yet.",
  managedBy: "Managed by the profile",
  profileCount: "{installed} installed \xB7 {active} active",
  installedCount: "{count} installed",
  noParts: "No parts declared.",
  sourceNotInstalled: "Not installed",
  showAll: "All",
  updatesTitle: "Updates",
  checkUpdates: "Check for updates",
  checking: "Checking\u2026",
  updatesEmpty: "Everything is up to date.",
  updatesEmptyBody: "Atlas checked {count} registry plugins. Git-installed bundles update from their own source.",
  updatesUnavailable: "Update checks are unavailable for this profile.",
  updateAvailable: "{count} updates available",
  updateCheckFailed: "Some checks failed.",
  noUpdateTargets: "No registry-installed bundles to check.",
  gitUpdateHint: "Installed from Git. Update it from its source with the Plugins page or dsh plugin.",
  updateNow: "Update now",
  updating: "Updating\u2026",
  updateDone: "Updated to {version}",
  updateRestart: "Updated to {version}. Restart DSH to finish.",
  updateFailed: "Update failed.",
  updateCancelled: "Update cancelled.",
  updateRestored: "The previous version was restored.",
  releaseNotesUnavailable: "The market does not provide release notes for this version.",
  updateNeedsBuilds: "This update needs build scripts. Approve them on the Plugins page.",
  openPluginsForBuilds: "Open Plugins",
  checkedAt: "Checked {when}",
  updateStepCheck: "Checking the target\u2026",
  updateStepRemove: "Removing the installed version\u2026",
  updateStepInstall: "Installing the new version\u2026",
  installSheetTitle: "Install {name}",
  installConfirmBody: "This installs the package from its published source and enables its bundle. Review the package facts before continuing.",
  installBuildWarning: "Build scripts are blocked until you approve them. Only approve scripts you understand and trust.",
  enableAfterInstall: "Enable after installation",
  installSpecTitle: "Install from a spec",
  installSpecBody: "A registry name, a Git address, an absolute path, or a tarball. The Host checks the spec before anything changes.",
  installSpecPlaceholder: "dsh-plugin-name, github:owner/repo, /path/to/package",
  inspect: "Check package",
  inspecting: "Checking\u2026",
  inspectAccepted: "Package found",
  inspectRefused: "This package cannot be installed",
  inspectBundle: "Includes a plugin bundle",
  inspectNoBundle: "No bundle patch \u2014 it cannot appear as a plugin",
  installPhaseStarting: "Starting the package manager\u2026",
  installPhaseInstalling: "Downloading and installing\u2026",
  installPhaseAttempt: "Registry {index} of {total}",
  installPhaseApplying: "Applying the bundle\u2026",
  installPhaseCancelling: "Cancelling\u2026",
  installPhaseDone: "Installed",
  installPhaseFailed: "Installation failed",
  installPhaseCancelled: "Installation cancelled",
  installPhaseUnknown: "Waiting for the Host\u2026",
  installRestart: "Installed. Restart DSH to finish loading it.",
  installOverridden: "Installed, but a higher-priority profile layer overrides it.",
  installApplied: "Installed and enabled.",
  installDisabled: "Installed. Enable it when you are ready.",
  installFailedReason: "The Host reported: {reason}",
  installPendingBuilds: "This package wants to run {count} build script(s): {names}",
  approveBuilds: "Allow and retry",
  approveBuildsHint: "Approving saves permission for this profile. It runs the scripts on the next install.",
  viewLog: "View log",
  hideLog: "Hide log",
  cancelInstall: "Cancel installation",
  closeSheet: "Close",
  installFromMarket: "Install",
  alreadyInstalled: "Already installed",
  differentVersion: "A different version is installed",
  providedByDsh: "Provided by DSH",
  installActionFailed: "The installation could not start.",
  toastInstalling: "Installing {name}\u2026",
  toastInstalled: "{name} installed",
  toastFailed: "Could not install {name}",
  toastToggleFailed: "Could not change {name}",
  toastToggleCancelled: "Change cancelled",
  toastRemoveFailed: "Could not uninstall {name}",
  toastRemoveCancelled: "Uninstall cancelled",
  toastUpdated: "{name} updated",
  toastUpdateCancelled: "{name} update cancelled",
  toastUpdateFailed: "Could not update {name}",
  toastEnabled: "{name} enabled",
  toastDisabled: "{name} disabled",
  toastRemoved: "{name} uninstalled",
  toastRestart: "Restart DSH to finish.",
  toastAction: "Open",
  toastDismiss: "Dismiss",
  palettePlaceholder: "Search plugins, installed bundles, and commands\u2026",
  paletteEmpty: "Type to search the catalog.",
  paletteNoResults: "Nothing matches.",
  palettePlugins: "Catalog",
  paletteInstalled: "Installed",
  paletteCommands: "Commands",
  paletteRecent: "Recent",
  paletteFavorites: "Favorites",
  paletteHint: "\u2191\u2193 to move \xB7 \u21B5 to open \xB7 esc to close",
  commandRefresh: "Refresh catalog",
  commandSources: "Manage market sources",
  commandInstall: "Install from a spec",
  commandInstalled: "Show installed plugins",
  commandUpdates: "Show updates",
  commandDiscover: "Show discover",
  commandOpen: "Open plugin",
  errorNetwork: "The network request failed.",
  errorPermission: "This connection is not allowed to manage plugins.",
  errorUnknown: "Something went wrong.",
  errorSettingsUnavailable: "This profile does not expose plugin market settings.",
  errorInvalidIndex: "This source is not a valid plugin market index.",
  errorFetchFailed: "The index could not be fetched.",
  errorInvalidQuery: "The search query was rejected.",
  errorNoBundle: "The package has no bundle patch.",
  errorNotFound: "The package was not found.",
  errorAlreadyInstalled: "The package is already installed.",
  errorIncompatible: "This connection does not support the package operation.",
  kbdMod: "\u2318",
  kbdCtrl: "Ctrl"
};
var zh = {
  panel: "\u63D2\u4EF6\u56FE\u8C31",
  openWorkbench: "\u6253\u5F00\u5DE5\u4F5C\u53F0",
  openWorkbenchTitle: "\u6253\u5F00\u63D2\u4EF6\u56FE\u8C31\u5DE5\u4F5C\u53F0",
  openWorkbenchBody: "\u5728\u4E00\u4E2A\u4E09\u680F\u5DE5\u4F5C\u53F0\u91CC\u53D1\u73B0\u3001\u5B89\u88C5\u5E76\u7BA1\u7406\u63D2\u4EF6\u3002",
  diagnostics: "\u8BCA\u65AD",
  lensHealth: "\u5065\u5EB7",
  searchHealth: "\u641C\u7D22\u5DF2\u5B89\u88C5\u63D2\u4EF6",
  attentionCount: "{count} \u4E2A\u9700\u8981\u5904\u7406",
  healthActive: "\u8FD0\u884C\u4E2D",
  healthDisabled: "\u5DF2\u7981\u7528\u7684\u7528\u6237\u63D2\u4EF6",
  healthProblems: "\u95EE\u9898",
  healthUpdates: "\u53EF\u66F4\u65B0",
  healthAllGood: "\u4E00\u5207\u6B63\u5E38",
  healthAllGoodBody: "\u6CA1\u6709\u9519\u8BEF\u3001\u7F3A\u5931\u6587\u4EF6\u3001\u5DF2\u7981\u7528\u7684\u7528\u6237\u63D2\u4EF6\u6216\u5F85\u66F4\u65B0\u9879\u3002",
  copyHealthReport: "\u590D\u5236\u5065\u5EB7\u62A5\u544A",
  enableDisabled: "\u542F\u7528\u6240\u6709\u5DF2\u7981\u7528\uFF08{count}\uFF09",
  bulkEnabling: "\u6B63\u5728\u542F\u7528 {done}/{total}\u2026",
  toastBulkEnabled: "\u5DF2\u542F\u7528 {count} \u4E2A\u63D2\u4EF6",
  toastBulkEnableFailed: "\u5DF2\u542F\u7528 {done} \u4E2A\uFF0C{failed} \u4E2A\u5931\u8D25",
  issueError: "\u5931\u8D25",
  issueMissing: "\u6587\u4EF6\u7F3A\u5931",
  issueDisabled: "\u5DF2\u7981\u7528",
  issueUpdate: "\u6709\u66F4\u65B0",
  issueUpdateError: "\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",
  issueRowFailed: "\u884C\u7EA7\u7EC4\u4EF6\u5931\u8D25",
  healthRows: "{count} \u4E2A\u884C\u7EA7\u95EE\u9898",
  restart: "\u91CD\u542F",
  restarting: "\u91CD\u542F\u4E2D\u2026",
  restartTitle: "\u91CD\u542F {name}\uFF1F",
  restartBody: "\u4F1A\u5148\u7981\u7528\u518D\u542F\u7528\u8BE5\u63D2\u4EF6\u3002\u8FC7\u7A0B\u4E2D\u63D2\u4EF6\u4F1A\u77ED\u6682\u4E2D\u65AD\u5E76\u53EF\u80FD\u89E6\u53D1 profile \u91CD\u8F7D\uFF1B\u5982\u679C\u91CD\u65B0\u542F\u7528\u5931\u8D25\uFF0C\u63D2\u4EF6\u4F1A\u4FDD\u6301\u7981\u7528\u3002",
  toastRestarted: "{name} \u5DF2\u91CD\u542F",
  toastRestartFailed: "\u65E0\u6CD5\u91CD\u542F {name}",
  toastRestartNeedsDSH: "\u6B64 profile \u53EA\u5728\u542F\u52A8\u65F6\u5E94\u7528\u6539\u52A8\uFF0C\u8BF7\u76F4\u63A5\u91CD\u542F DSH\u3002",
  toastRestartEnableFailed: "{name} \u5DF2\u7981\u7528\uFF0C\u4F46\u91CD\u65B0\u542F\u7528\u5931\u8D25\u3002\u8BF7\u5230 Installed \u624B\u52A8\u542F\u7528\u3002",
  toastRestartSelf: "\u5DE5\u4F5C\u53F0\u4E0D\u80FD\u81EA\u6211\u91CD\u542F\u3002\u8BF7\u5230\u63D2\u4EF6\u9875\u91CD\u542F Plugin Atlas\u3002",
  bulkUpdateAll: "\u5168\u90E8\u66F4\u65B0\uFF08{count}\uFF09",
  bulkUpdateTitle: "\u66F4\u65B0 {count} \u4E2A\u63D2\u4EF6\uFF1F",
  bulkUpdateBody: "\u63D2\u4EF6\u4F1A\u9010\u4E2A\u66F4\u65B0\u3002\u8FC7\u7A0B\u4E2D\u53EF\u80FD\u89E6\u53D1 profile \u91CD\u8F7D\u6216\u9700\u8981\u91CD\u542F DSH\uFF1B\u5355\u4E2A\u5931\u8D25\u4E0D\u4F1A\u4E2D\u6B62\u540E\u7EED\u3002",
  bulkUpdateConfirm: "\u5168\u90E8\u66F4\u65B0",
  bulkUpdateRunning: "\u6B63\u5728\u66F4\u65B0\u63D2\u4EF6",
  bulkUpdateFinished: "\u66F4\u65B0\u5B8C\u6210",
  bulkUpdateStoppedTitle: "\u66F4\u65B0\u5DF2\u505C\u6B62",
  bulkUpdateProgress: "\u5DF2\u5B8C\u6210 {done}/{total}",
  bulkUpdateCurrent: "\u6B63\u5728\u66F4\u65B0 {name}",
  bulkUpdatePreparing: "\u51C6\u5907\u4E2D\u2026",
  stopAfterCurrent: "\u505C\u6B62\u540E\u7EED",
  bulkUpdateStopping: "\u5F53\u524D\u63D2\u4EF6\u5B8C\u6210\u540E\u505C\u6B62\u2026",
  bulkUpdateFailures: "{count} \u4E2A\u5931\u8D25",
  toastBulkUpdated: "\u5DF2\u66F4\u65B0 {count} \u4E2A\u63D2\u4EF6",
  toastBulkUpdateFailed: "\u5DF2\u66F4\u65B0 {done} \u4E2A\uFF0C{failed} \u4E2A\u5931\u8D25",
  openDetails: "\u8BE6\u60C5",
  enable: "\u542F\u7528",
  diagnosticsTitle: "\u63D2\u4EF6\u56FE\u8C31\u8BCA\u65AD",
  diagnosticsBody: "\u9762\u677F\u3001\u670D\u52A1\u3001\u7D22\u5F15\u6E90\u548C\u6700\u8FD1\u4E00\u6B21\u8BFB\u53D6\u7684\u53EA\u8BFB\u5FEB\u7167\u3002",
  retryLoad: "\u91CD\u65B0\u8BFB\u53D6",
  copyDiagnostics: "\u590D\u5236\u8BCA\u65AD",
  marketUnavailableTitle: "\u672A\u542F\u7528\u81EA\u5B9A\u4E49\u63D2\u4EF6\u7D22\u5F15",
  marketUnavailableBody: "\u63D2\u4EF6\u56FE\u8C31\u4F7F\u7528\u5B98\u65B9\u63D2\u4EF6\u5E02\u573A\u3002\u542F\u7528 Custom plugin indexes \u540E\u5373\u53EF\u6D4F\u89C8\u5DF2\u8FDE\u63A5\u7684\u76EE\u5F55\uFF1B\u5DF2\u5B89\u88C5\u63D2\u4EF6\u4E0D\u53D7\u5F71\u54CD\u3002",
  enableMarket: "\u542F\u7528\u5E76\u91CD\u8BD5",
  enablingMarket: "\u542F\u7528\u4E2D\u2026",
  marketRestart: "\u5DF2\u542F\u7528\u3002\u5982\u679C Discover \u4ECD\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u542F\u4E00\u6B21 DSH\u3002",
  crashTitle: "\u5DE5\u4F5C\u53F0\u52A0\u8F7D\u5931\u8D25",
  crashBody: "\u9762\u677F\u9047\u5230\u610F\u5916\u9519\u8BEF\u3002\u53EF\u4EE5\u91CD\u8BD5\uFF0C\u6216\u590D\u5236\u8BCA\u65AD\u4FE1\u606F\u53CD\u9988\u3002",
  title: "\u63D2\u4EF6\u56FE\u8C31",
  subtitle: "\u4E00\u4E2A\u5B89\u9759\u7684\u5730\u65B9\uFF0C\u7BA1\u597D\u6240\u6709\u63D2\u4EF6\u3002",
  lensDiscover: "\u53D1\u73B0",
  lensInstalled: "\u5DF2\u5B89\u88C5",
  lensUpdates: "\u66F4\u65B0",
  quickFind: "\u5FEB\u901F\u67E5\u627E",
  quickFindHint: "\u641C\u7D22\u63D2\u4EF6\u548C\u547D\u4EE4",
  refresh: "\u5237\u65B0",
  refreshMarket: "\u5237\u65B0\u76EE\u5F55",
  installFromSpec: "\u4ECE\u5305\u540D\u5B89\u88C5",
  manageSources: "\u7BA1\u7406\u6765\u6E90",
  close: "\u5173\u95ED",
  cancel: "\u53D6\u6D88",
  retry: "\u91CD\u8BD5",
  back: "\u8FD4\u56DE",
  open: "\u6253\u5F00",
  copy: "\u590D\u5236",
  copied: "\u5DF2\u590D\u5236",
  clearFilters: "\u6E05\u9664\u7B5B\u9009",
  clearSearch: "\u6E05\u9664\u641C\u7D22",
  filters: "\u7B5B\u9009",
  sourcesTitle: "\u5E02\u573A\u6765\u6E90",
  sourcesDescription: "\u56FE\u8C31\u8BFB\u53D6\u8FD9\u4E2A profile \u91CC\u5DF2\u914D\u7F6E\u7684\u63D2\u4EF6\u5E02\u573A\u7D22\u5F15\u3002\u6DFB\u52A0\u793E\u533A\u76EE\u5F55\uFF0C\u6216\u6307\u5411\u4F60\u4FE1\u4EFB\u7684\u7D22\u5F15\u3002",
  sourcePlaceholder: "https://example.com/index.json",
  sourceUrl: "\u7D22\u5F15\u5730\u5740",
  addSource: "\u6DFB\u52A0\u6765\u6E90",
  addCommunity: "\u6DFB\u52A0\u793E\u533A\u76EE\u5F55",
  communityHint: "\u516C\u5F00\u7684 dsh-plugin-catalog \u7D22\u5F15\uFF0C\u7531 jsDelivr \u63D0\u4F9B\u3002\u672A\u7ECF\u4F60\u786E\u8BA4\uFF0C\u56FE\u8C31\u4E0D\u4F1A\u4ECE\u4EFB\u4F55\u7D22\u5F15\u5B89\u88C5\u63D2\u4EF6\u3002",
  removeSource: "\u79FB\u9664\u6765\u6E90",
  removeSourceNamed: "\u79FB\u9664\u6765\u6E90 {url}",
  noSources: "\u8FD8\u6CA1\u6709\u5E02\u573A\u6765\u6E90",
  noSourcesBody: "\u56FE\u8C31\u4ECD\u4F1A\u5217\u51FA\u5DF2\u5B89\u88C5\u63D2\u4EF6\u548C DSH \u81EA\u5E26\u76EE\u5F55\u3002\u6DFB\u52A0\u793E\u533A\u7D22\u5F15\u53EF\u4EE5\u53D1\u73B0\u66F4\u591A\u3002",
  sourceInvalid: "\u8BF7\u8F93\u5165\u6709\u6548\u7684 http(s) \u5730\u5740\u3002",
  sourceDuplicate: "\u8FD9\u4E2A\u5730\u5740\u5DF2\u7ECF\u914D\u7F6E\u8FC7\u4E86\u3002",
  sourceUnavailable: "\u5F53\u524D profile \u6CA1\u6709\u5F00\u653E\u63D2\u4EF6\u5E02\u573A\u8BBE\u7F6E\u3002",
  sourceFailed: "\u6765\u6E90\u4FDD\u5B58\u5931\u8D25\u3002",
  sourceWait: "\u7B49\u6765\u6E90\u5217\u8868\u52A0\u8F7D\u5B8C\u6210\u3002",
  sourceCount: "{count} \u4E2A\u6765\u6E90",
  selectedSource: "\u6765\u6E90",
  useSource: "\u4F7F\u7528\u8FD9\u4E2A\u6765\u6E90",
  confirmRemoveSource: "\u79FB\u9664 {url}\uFF1F",
  removeSourceNow: "\u79FB\u9664",
  currentSource: "\u5F53\u524D",
  indexError: "\u7D22\u5F15\u8BFB\u53D6\u5931\u8D25\u3002",
  searchCatalog: "\u641C\u7D22\u76EE\u5F55",
  searchInstalled: "\u7B5B\u9009\u5DF2\u5B89\u88C5\u63D2\u4EF6",
  searchUpdates: "\u7B5B\u9009\u66F4\u65B0",
  allCategories: "\u5168\u90E8",
  categories: "\u5206\u7C7B",
  labels: "\u6807\u7B7E",
  favorites: "\u6536\u85CF",
  favoritesOnly: "\u4EC5\u770B\u6536\u85CF",
  recent: "\u6700\u8FD1\u67E5\u770B",
  sortRecommended: "\u63A8\u8350",
  sortNewest: "\u6700\u65B0",
  resultsCount: "{count} \u4E2A\u63D2\u4EF6",
  loadingCatalog: "\u6B63\u5728\u8BFB\u53D6\u7D22\u5F15\u2026",
  noResults: "\u6CA1\u6709\u5339\u914D\u7684\u63D2\u4EF6\u3002",
  noResultsBody: "\u8BD5\u8BD5\u66F4\u77ED\u7684\u5173\u952E\u8BCD\u3001\u6362\u4E2A\u5206\u7C7B\uFF0C\u6216\u6E05\u9664\u7B5B\u9009\u3002",
  loadMore: "\u52A0\u8F7D\u66F4\u591A",
  loadingMore: "\u52A0\u8F7D\u4E2D\u2026",
  catalogEmpty: "\u6DFB\u52A0\u4E00\u4E2A\u76EE\u5F55\uFF0C\u5F00\u59CB\u63A2\u7D22\u3002",
  catalogEmptyBody: "\u56FE\u8C31\u80FD\u8BFB\u53D6\u4EFB\u4F55 DSH \u63D2\u4EF6\u5E02\u573A\u7D22\u5F15\u3002\u793E\u533A\u76EE\u5F55\u6536\u5F55\u4E86\u6570\u5343\u4E2A\u63D2\u4EF6\u3002",
  openSources: "\u5E02\u573A\u6765\u6E90",
  favoritesEmpty: "\u8FD8\u6CA1\u6709\u6536\u85CF\u3002\u70B9\u63D2\u4EF6\u4E0A\u7684\u661F\u6807\u628A\u5B83\u7559\u5728\u8FD9\u91CC\u3002",
  updatesOnly: "\u66F4\u65B0",
  lastUpdated: "\u7D22\u5F15\u8BFB\u53D6\u4E8E {when}",
  indexFresh: "\u5DF2\u662F\u6700\u65B0",
  marketUnavailable: "\u5E02\u573A\u6D4F\u89C8\u4E0D\u53EF\u7528\u3002",
  marketUnavailableBody: "\u5F53\u524D\u8FDE\u63A5\u53EF\u4EE5\u7BA1\u7406\u5DF2\u5B89\u88C5\u63D2\u4EF6\uFF0C\u4F46\u4E0D\u80FD\u8BFB\u53D6\u63D2\u4EF6\u5E02\u573A\u7D22\u5F15\u3002",
  selectHint: "\u9009\u62E9\u4E00\u4E2A\u63D2\u4EF6\u67E5\u770B\u8BE6\u60C5\u3002",
  selectHintBody: "\u6216\u6309 {kbd} K \u5FEB\u901F\u8DF3\u8F6C\u3002",
  install: "\u5B89\u88C5",
  installAndEnable: "\u5B89\u88C5\u5E76\u542F\u7528",
  installing: "\u5B89\u88C5\u4E2D\u2026",
  installed: "\u5DF2\u5B89\u88C5",
  update: "\u66F4\u65B0",
  updateTo: "\u66F4\u65B0\u5230 {version}",
  available: "\u53EF\u5B89\u88C5",
  enabled: "\u5DF2\u542F\u7528",
  disabled: "\u5DF2\u505C\u7528",
  active: "\u542F\u7528\u4E2D",
  inactive: "\u672A\u542F\u7528",
  restartRequired: "\u9700\u8981\u91CD\u542F",
  overridden: "\u88AB\u8986\u76D6",
  overriddenHint: "\u88AB\u66F4\u9AD8\u4F18\u5148\u7EA7\u7684 profile \u5C42\u8986\u76D6\u3002",
  failed: "\u5931\u8D25",
  version: "\u7248\u672C",
  latest: "\u6700\u65B0",
  published: "\u53D1\u5E03",
  author: "\u4F5C\u8005",
  category: "\u5206\u7C7B",
  source: "\u6765\u6E90",
  repository: "\u4ED3\u5E93",
  homepage: "\u4E3B\u9875",
  packageName: "\u5305\u540D",
  facts: "\u8BE6\u60C5",
  details: "\u63D2\u4EF6\u8BE6\u60C5",
  about: "\u8BF4\u660E",
  readmeUnavailable: "\u6CA1\u6709\u627E\u5230\u957F\u8BF4\u660E\u3002",
  versions: "\u7248\u672C",
  versionCount: "{count} \u4E2A\u7248\u672C",
  compatible: "\u517C\u5BB9",
  incompatible: "\u9700\u8981 DSH {runtime}",
  prerelease: "\u9884\u53D1\u5E03",
  installedVersion: "\u5DF2\u5B89\u88C5",
  openInPlugins: "\u5728\u63D2\u4EF6\u9875\u6253\u5F00",
  favorite: "\u52A0\u5165\u6536\u85CF",
  unfavorite: "\u53D6\u6D88\u6536\u85CF",
  favoriteShort: "\u6536\u85CF",
  viewSource: "\u67E5\u770B\u6E90\u7801",
  viewHomepage: "\u67E5\u770B\u4E3B\u9875",
  loadDetail: "\u6B63\u5728\u8BFB\u53D6\u8BF4\u660E\u2026",
  detailFailed: "\u8BF4\u660E\u8BFB\u53D6\u5931\u8D25\u3002",
  detailTooLarge: "\u8BF4\u660E\u592A\u5927\uFF0C\u65E0\u6CD5\u663E\u793A\u3002",
  detailNetwork: "\u8BF4\u660E\u4E0B\u8F7D\u5931\u8D25\u3002",
  detailDenied: "Host \u62D2\u7EDD\u8BFB\u53D6\u8FD9\u4EFD\u8BF4\u660E\u3002",
  detailGitUnavailable: "\u4ED3\u5E93\u8BFB\u53D6\u5931\u8D25\u3002",
  detailInvalid: "\u8BF4\u660E\u683C\u5F0F\u65E0\u6548\u3002",
  detailTruncated: "\u8BF4\u660E\u8F83\u957F\uFF0C\u53EA\u663E\u793A\u524D\u9762\u4E00\u90E8\u5206\u3002",
  showLess: "\u6536\u8D77",
  showMore: "\u5C55\u5F00",
  packageSpec: "\u5305\u63CF\u8FF0",
  openExternal: "\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",
  profileLoading: "\u6B63\u5728\u8BFB\u53D6 profile\u2026",
  profileError: "profile \u8BFB\u53D6\u5931\u8D25\u3002",
  groupActive: "\u5DF2\u542F\u7528",
  groupInactive: "\u5DF2\u505C\u7528",
  groupAvailable: "DSH \u81EA\u5E26",
  groupProblems: "\u9700\u8981\u5904\u7406",
  rows: "\u7EC4\u6210\u90E8\u5206",
  rowCount: "{count} \u4E2A\u90E8\u5206",
  toggleBundle: "\u5207\u6362 {name}",
  toggleRow: "\u5207\u6362\u90E8\u5206 {name}",
  managedElsewhere: "\u7531\u5176\u4ED6\u5C42\u7BA1\u7406",
  unaddressable: "\u65E0\u6CD5\u5728\u8FD9\u91CC\u5207\u6362",
  rowPhaseActive: "\u8FD0\u884C\u4E2D",
  rowPhaseFailed: "\u542F\u52A8\u5931\u8D25",
  rowPhasePending: "\u542F\u52A8\u4E2D\u2026",
  rowPhaseLoading: "\u52A0\u8F7D\u4E2D\u2026",
  rowPhaseUnloading: "\u505C\u6B62\u4E2D\u2026",
  rowPhaseIdle: "\u7A7A\u95F2",
  remove: "\u5378\u8F7D",
  removeTitle: "\u5378\u8F7D {name}\uFF1F",
  removeBody: "\u8FD9\u4F1A\u4ECE\u5F53\u524D profile \u79FB\u9664\u5305\u5E76\u5378\u8F7D\u5B83\u7684\u63D2\u4EF6\u3002\u5982\u679C\u79FB\u9664\u5931\u8D25\uFF0C\u63D2\u4EF6\u7BA1\u7406\u5668\u4F1A\u6062\u590D\u4E4B\u524D\u7684\u6587\u4EF6\u3002",
  confirmRemove: "\u786E\u8BA4\u5378\u8F7D",
  removing: "\u5378\u8F7D\u4E2D\u2026",
  noInstalled: "\u8FD8\u6CA1\u6709\u5B89\u88C5\u63D2\u4EF6\u3002",
  noInstalledBody: "\u53BB\u53D1\u73B0\u4E00\u4E2A\u63D2\u4EF6\uFF0C\u6216\u4ECE\u5305\u540D\u5B89\u88C5\u3002",
  availableHint: "DSH \u81EA\u5E26\uFF0C\u5C1A\u672A\u542F\u7528\u3002",
  managedBy: "\u7531 profile \u7BA1\u7406",
  profileCount: "\u5DF2\u5B89\u88C5 {installed} \xB7 \u542F\u7528 {active}",
  installedCount: "\u5DF2\u5B89\u88C5 {count} \u4E2A",
  noParts: "\u6CA1\u6709\u58F0\u660E\u7EC4\u6210\u90E8\u5206\u3002",
  sourceNotInstalled: "\u672A\u5B89\u88C5",
  showAll: "\u5168\u90E8",
  updatesTitle: "\u66F4\u65B0",
  checkUpdates: "\u68C0\u67E5\u66F4\u65B0",
  checking: "\u68C0\u67E5\u4E2D\u2026",
  updatesEmpty: "\u6240\u6709\u63D2\u4EF6\u90FD\u662F\u6700\u65B0\u7684\u3002",
  updatesEmptyBody: "\u56FE\u8C31\u68C0\u67E5\u4E86 {count} \u4E2A\u6765\u81EA registry \u7684\u63D2\u4EF6\u3002Git \u5B89\u88C5\u7684\u5305\u9700\u8981\u4ECE\u5B83\u81EA\u5DF1\u7684\u6765\u6E90\u66F4\u65B0\u3002",
  updatesUnavailable: "\u5F53\u524D profile \u65E0\u6CD5\u68C0\u67E5\u66F4\u65B0\u3002",
  updateAvailable: "{count} \u4E2A\u66F4\u65B0\u53EF\u7528",
  updateCheckFailed: "\u90E8\u5206\u68C0\u67E5\u5931\u8D25\u3002",
  noUpdateTargets: "\u6CA1\u6709\u6765\u81EA registry \u7684\u5DF2\u5B89\u88C5\u5305\u53EF\u68C0\u67E5\u3002",
  gitUpdateHint: "\u4ECE Git \u5B89\u88C5\u3002\u8BF7\u5230\u300C\u63D2\u4EF6\u300D\u9875\u6216\u4F7F\u7528 dsh plugin \u4ECE\u539F\u6765\u6E90\u66F4\u65B0\u3002",
  updateNow: "\u7ACB\u5373\u66F4\u65B0",
  updating: "\u66F4\u65B0\u4E2D\u2026",
  updateDone: "\u5DF2\u66F4\u65B0\u5230 {version}",
  updateRestart: "\u5DF2\u66F4\u65B0\u5230 {version}\u3002\u91CD\u542F DSH \u540E\u5B8C\u6210\u3002",
  updateFailed: "\u66F4\u65B0\u5931\u8D25\u3002",
  updateCancelled: "\u66F4\u65B0\u5DF2\u53D6\u6D88\u3002",
  updateRestored: "\u5DF2\u6062\u590D\u4E4B\u524D\u7684\u7248\u672C\u3002",
  releaseNotesUnavailable: "\u5E02\u573A\u6CA1\u6709\u63D0\u4F9B\u8FD9\u4E2A\u7248\u672C\u7684\u66F4\u65B0\u8BF4\u660E\u3002",
  updateNeedsBuilds: "\u8FD9\u4E2A\u66F4\u65B0\u9700\u8981\u8FD0\u884C\u6784\u5EFA\u811A\u672C\uFF0C\u8BF7\u5230\u300C\u63D2\u4EF6\u300D\u9875\u6279\u51C6\u3002",
  openPluginsForBuilds: "\u6253\u5F00\u63D2\u4EF6\u9875",
  checkedAt: "\u68C0\u67E5\u4E8E {when}",
  updateStepCheck: "\u6B63\u5728\u68C0\u67E5\u76EE\u6807\u7248\u672C\u2026",
  updateStepRemove: "\u6B63\u5728\u79FB\u9664\u5DF2\u5B89\u88C5\u7248\u672C\u2026",
  updateStepInstall: "\u6B63\u5728\u5B89\u88C5\u65B0\u7248\u672C\u2026",
  installSheetTitle: "\u5B89\u88C5 {name}",
  installConfirmBody: "\u8FD9\u4F1A\u4ECE\u5DF2\u53D1\u5E03\u7684\u6765\u6E90\u5B89\u88C5\u5305\u5E76\u542F\u7528\u5B83\u7684 bundle\u3002\u7EE7\u7EED\u524D\u8BF7\u786E\u8BA4\u5305\u4FE1\u606F\u3002",
  installBuildWarning: "\u6784\u5EFA\u811A\u672C\u9ED8\u8BA4\u88AB\u62E6\u622A\u3002\u53EA\u6279\u51C6\u4F60\u7406\u89E3\u5E76\u4FE1\u4EFB\u7684\u811A\u672C\u3002",
  enableAfterInstall: "\u5B89\u88C5\u540E\u542F\u7528",
  installSpecTitle: "\u4ECE\u5305\u63CF\u8FF0\u5B89\u88C5",
  installSpecBody: "registry \u5305\u540D\u3001Git \u5730\u5740\u3001\u7EDD\u5BF9\u8DEF\u5F84\u6216 tarball\u3002Host \u4F1A\u5148\u68C0\u67E5\u63CF\u8FF0\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u6539\u52A8\u3002",
  installSpecPlaceholder: "dsh-plugin-name\u3001github:owner/repo\u3001/path/to/package",
  inspect: "\u68C0\u67E5\u5305",
  inspecting: "\u68C0\u67E5\u4E2D\u2026",
  inspectAccepted: "\u627E\u5230\u5305",
  inspectRefused: "\u8FD9\u4E2A\u5305\u65E0\u6CD5\u5B89\u88C5",
  inspectBundle: "\u5305\u542B\u63D2\u4EF6 bundle",
  inspectNoBundle: "\u6CA1\u6709 bundle patch\uFF0C\u4E0D\u4F1A\u51FA\u73B0\u5728\u63D2\u4EF6\u5217\u8868\u91CC",
  installPhaseStarting: "\u6B63\u5728\u542F\u52A8\u5305\u7BA1\u7406\u5668\u2026",
  installPhaseInstalling: "\u6B63\u5728\u4E0B\u8F7D\u5E76\u5B89\u88C5\u2026",
  installPhaseAttempt: "registry {index}/{total}",
  installPhaseApplying: "\u6B63\u5728\u5E94\u7528 bundle\u2026",
  installPhaseCancelling: "\u6B63\u5728\u53D6\u6D88\u2026",
  installPhaseDone: "\u5B89\u88C5\u5B8C\u6210",
  installPhaseFailed: "\u5B89\u88C5\u5931\u8D25",
  installPhaseCancelled: "\u5B89\u88C5\u5DF2\u53D6\u6D88",
  installPhaseUnknown: "\u6B63\u5728\u7B49\u5F85 Host\u2026",
  installRestart: "\u5DF2\u5B89\u88C5\u3002\u91CD\u542F DSH \u540E\u5B8C\u6210\u52A0\u8F7D\u3002",
  installOverridden: "\u5DF2\u5B89\u88C5\uFF0C\u4F46\u88AB\u66F4\u9AD8\u4F18\u5148\u7EA7\u7684 profile \u5C42\u8986\u76D6\u3002",
  installApplied: "\u5DF2\u5B89\u88C5\u5E76\u542F\u7528\u3002",
  installDisabled: "\u5DF2\u5B89\u88C5\u3002\u51C6\u5907\u597D\u540E\u518D\u542F\u7528\u3002",
  installFailedReason: "Host \u62A5\u544A\uFF1A{reason}",
  installPendingBuilds: "\u8FD9\u4E2A\u5305\u60F3\u8FD0\u884C {count} \u4E2A\u6784\u5EFA\u811A\u672C\uFF1A{names}",
  approveBuilds: "\u5141\u8BB8\u5E76\u91CD\u8BD5",
  approveBuildsHint: "\u6279\u51C6\u4F1A\u4E3A\u5F53\u524D profile \u4FDD\u5B58\u8BB8\u53EF\uFF0C\u5E76\u5728\u4E0B\u4E00\u6B21\u5B89\u88C5\u65F6\u8FD0\u884C\u8FD9\u4E9B\u811A\u672C\u3002",
  viewLog: "\u67E5\u770B\u65E5\u5FD7",
  hideLog: "\u6536\u8D77\u65E5\u5FD7",
  cancelInstall: "\u53D6\u6D88\u5B89\u88C5",
  closeSheet: "\u5173\u95ED",
  installFromMarket: "\u5B89\u88C5",
  alreadyInstalled: "\u5DF2\u5B89\u88C5",
  differentVersion: "\u5DF2\u5B89\u88C5\u53E6\u4E00\u4E2A\u7248\u672C",
  providedByDsh: "DSH \u81EA\u5E26",
  installActionFailed: "\u5B89\u88C5\u65E0\u6CD5\u5F00\u59CB\u3002",
  toastInstalling: "\u6B63\u5728\u5B89\u88C5 {name}\u2026",
  toastInstalled: "{name} \u5B89\u88C5\u5B8C\u6210",
  toastFailed: "\u65E0\u6CD5\u5B89\u88C5 {name}",
  toastToggleFailed: "\u65E0\u6CD5\u5207\u6362 {name}",
  toastToggleCancelled: "\u5DF2\u53D6\u6D88\u5207\u6362",
  toastRemoveFailed: "\u65E0\u6CD5\u5378\u8F7D {name}",
  toastRemoveCancelled: "\u5DF2\u53D6\u6D88\u5378\u8F7D",
  toastUpdated: "{name} \u5DF2\u66F4\u65B0",
  toastUpdateCancelled: "{name} \u66F4\u65B0\u5DF2\u53D6\u6D88",
  toastUpdateFailed: "\u65E0\u6CD5\u66F4\u65B0 {name}",
  toastEnabled: "{name} \u5DF2\u542F\u7528",
  toastDisabled: "{name} \u5DF2\u505C\u7528",
  toastRemoved: "{name} \u5DF2\u5378\u8F7D",
  toastRestart: "\u91CD\u542F DSH \u540E\u5B8C\u6210\u3002",
  toastAction: "\u6253\u5F00",
  toastDismiss: "\u5173\u95ED",
  palettePlaceholder: "\u641C\u7D22\u63D2\u4EF6\u3001\u5DF2\u5B89\u88C5 bundle \u548C\u547D\u4EE4\u2026",
  paletteEmpty: "\u8F93\u5165\u5173\u952E\u8BCD\u641C\u7D22\u76EE\u5F55\u3002",
  paletteNoResults: "\u6CA1\u6709\u5339\u914D\u9879\u3002",
  palettePlugins: "\u76EE\u5F55",
  paletteInstalled: "\u5DF2\u5B89\u88C5",
  paletteCommands: "\u547D\u4EE4",
  paletteRecent: "\u6700\u8FD1",
  paletteFavorites: "\u6536\u85CF",
  paletteHint: "\u2191\u2193 \u79FB\u52A8 \xB7 \u21B5 \u6253\u5F00 \xB7 esc \u5173\u95ED",
  commandRefresh: "\u5237\u65B0\u76EE\u5F55",
  commandSources: "\u7BA1\u7406\u5E02\u573A\u6765\u6E90",
  commandInstall: "\u4ECE\u5305\u540D\u5B89\u88C5",
  commandInstalled: "\u67E5\u770B\u5DF2\u5B89\u88C5",
  commandUpdates: "\u67E5\u770B\u66F4\u65B0",
  commandDiscover: "\u56DE\u5230\u53D1\u73B0",
  commandOpen: "\u6253\u5F00\u63D2\u4EF6",
  errorNetwork: "\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25\u3002",
  errorPermission: "\u5F53\u524D\u8FDE\u63A5\u6CA1\u6709\u7BA1\u7406\u63D2\u4EF6\u7684\u6743\u9650\u3002",
  errorUnknown: "\u51FA\u4E86\u70B9\u95EE\u9898\u3002",
  errorSettingsUnavailable: "\u5F53\u524D profile \u6CA1\u6709\u5F00\u653E\u63D2\u4EF6\u5E02\u573A\u8BBE\u7F6E\u3002",
  errorInvalidIndex: "\u8FD9\u4E2A\u6765\u6E90\u4E0D\u662F\u6709\u6548\u7684\u63D2\u4EF6\u5E02\u573A\u7D22\u5F15\u3002",
  errorFetchFailed: "\u7D22\u5F15\u62C9\u53D6\u5931\u8D25\u3002",
  errorInvalidQuery: "\u641C\u7D22\u8BF7\u6C42\u88AB\u62D2\u7EDD\u3002",
  errorNoBundle: "\u8FD9\u4E2A\u5305\u6CA1\u6709 bundle patch\u3002",
  errorNotFound: "\u6CA1\u6709\u627E\u5230\u8FD9\u4E2A\u5305\u3002",
  errorAlreadyInstalled: "\u8FD9\u4E2A\u5305\u5DF2\u7ECF\u5B89\u88C5\u3002",
  errorIncompatible: "\u5F53\u524D\u8FDE\u63A5\u4E0D\u652F\u6301\u8FD9\u4E2A\u5305\u64CD\u4F5C\u3002",
  kbdMod: "\u2318",
  kbdCtrl: "Ctrl"
};

// src/client/index.jsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var inject = ["slots", "locale", "remote", "remote.pluginManager", "layout", "remoteAccess"];
function AtlasPanelEntry(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AtlasBoundary, { t: props.t, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AtlasPanel, { ...props }) });
}
function OpenWorkbenchButton({ t, subject, open }) {
  if (subject?.pkg?.name !== "dsh-plugin-atlas") return null;
  if (subject.kind !== "bundle" && subject.kind !== "row") return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-sm", onClick: open, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AtlasGlyph, { size: 13 }),
    t("openWorkbench")
  ] });
}
function OpenWorkbenchSection({ t, subject, open }) {
  if (subject?.pkg?.name !== "dsh-plugin-atlas") return null;
  if (subject.kind !== "bundle" && subject.kind !== "row") return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "atlas-detail-section atlas-open-workbench", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "atlas-open-workbench-text", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { className: "atlas-open-workbench-title", children: t("openWorkbenchTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "atlas-open-workbench-body", children: t("openWorkbenchBody") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "atlas-btn atlas-btn-primary", onClick: open, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AtlasGlyph, { size: 14 }),
      t("openWorkbench")
    ] })
  ] });
}
function apply(ctx) {
  const t = ctx.locale.bind(NS);
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), "plugin-atlas: dictionaries");
  ctx.effect(() => {
    const element = document.createElement("style");
    element.dataset.pluginAtlas = "styles";
    element.textContent = styles_default;
    document.head.appendChild(element);
    return () => {
      element.remove();
    };
  }, "plugin-atlas: styles");
  const controller = new AtlasController(ctx);
  controller.setPanelActive(ctx.layout.panelInfo.getSnapshot().activePanelId === PANEL_ID);
  ctx.effect(() => () => controller.dispose(), "plugin-atlas: controller");
  const face = () => ({
    // The renderer synthesizes `t` from `locale: NS`; `useLocale` is a hook
    // source like any other and must be contributed explicitly.
    hooks: { atlas: controller, locale: ctx.locale },
    controller,
    resolveText: (text) => controller.resolveText(text)
  });
  ctx.remoteAccess.whenAccess("pluginManager/listBundles", function* () {
    if (controller.state.booted) {
      controller.profileChanged();
      void controller.sourcesChanged();
    }
    yield ctx.remote.$on("plugin-manager/changed", () => {
      controller.profileChanged();
    });
    yield ctx.remote.$on("plugin-manager/install-state", (progress) => {
      controller.onInstallState(progress);
    });
    yield ctx.remote.$on("plugin-manager/install-log", (chunk) => {
      controller.onInstallLog(chunk);
    });
    yield ctx.remote.$on("plugin-manager/update-state", (progress) => {
      controller.onUpdateState(progress);
    });
    yield ctx.remote.$on("plugin-market/changed", () => {
      void controller.sourcesChanged();
    });
    yield ctx.on("connection/reset", () => {
      controller.reset();
    });
    yield ctx.layout.panelInfo.subscribe(() => {
      const active = ctx.layout.panelInfo.getSnapshot().activePanelId === PANEL_ID;
      controller.setPanelActive(active);
      if (active) return;
      controller.closePalette();
      controller.closeSources();
      controller.toggleRail(false);
    });
    yield ctx.effect(() => {
      const onKeyDown = (event) => {
        if (!(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== "k") return;
        if (ctx.layout.panelInfo.getSnapshot().activePanelId !== PANEL_ID) return;
        event.preventDefault();
        if (controller.state.paletteOpen) controller.closePalette();
        else controller.openPalette();
      };
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
      };
    }, "plugin-atlas: quick find shortcut");
    yield ctx.slots.inject("main", () => ctx.slots.register({
      name: "main",
      key: PANEL_ID,
      locale: NS,
      inject: face
    }, AtlasPanelEntry));
    yield ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
      name: "sidebar.panellist",
      id: PANEL_ID,
      order: 2,
      label: () => t("panel"),
      locale: NS
    }, AtlasPanelIcon));
    yield ctx.slots.inject("shell.overlay", () => ctx.slots.register({
      name: "shell.overlay",
      id: "dsh-plugin-atlas.toast",
      locale: NS,
      inject: face
    }, AtlasToast));
    yield ctx.slots.inject("plugins.detail.actions", () => ctx.slots.register({
      name: "plugins.detail.actions",
      id: "dsh-plugin-atlas.open-workbench",
      locale: NS,
      inject: () => ({ open: () => {
        ctx.layout.selectPanel(PANEL_ID);
      } })
    }, OpenWorkbenchButton));
    yield ctx.slots.inject("plugins.detail.section", () => ctx.slots.register({
      name: "plugins.detail.section",
      id: "dsh-plugin-atlas.open-workbench-section",
      locale: NS,
      inject: () => ({ open: () => {
        ctx.layout.selectPanel(PANEL_ID);
      } })
    }, OpenWorkbenchSection));
  });
}

    return module.exports;
  },
});
