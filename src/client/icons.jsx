/** Small, theme-friendly line icons owned by Plugin Atlas. */

function Svg({ size = 16, children, className, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function IconSearch(props) {
  return <Svg {...props}><circle cx="7" cy="7" r="4.2" /><path d="m10.2 10.2 3 3" /></Svg>
}

export function IconPlus(props) {
  return <Svg {...props}><path d="M8 3.2v9.6M3.2 8h9.6" /></Svg>
}

export function IconRefresh(props) {
  return <Svg {...props}><path d="M13.1 7.2A5.2 5.2 0 1 0 12.4 10" /><path d="M13.2 3.6v3.7H9.5" /></Svg>
}

export function IconClose(props) {
  return <Svg {...props}><path d="m4.2 4.2 7.6 7.6M11.8 4.2l-7.6 7.6" /></Svg>
}

export function IconChevronDown(props) {
  return <Svg {...props}><path d="m4.2 6.2 3.8 3.8 3.8-3.8" /></Svg>
}

export function IconChevronRight(props) {
  return <Svg {...props}><path d="m6.2 4.2 3.8 3.8-3.8 3.8" /></Svg>
}

export function IconChevronLeft(props) {
  return <Svg {...props}><path d="M9.8 4.2 6 8l3.8 3.8" /></Svg>
}

export function IconArrowUpRight(props) {
  return <Svg {...props}><path d="M4.4 11.6 11.5 4.5M5.6 4.5h5.9v5.9" /></Svg>
}

export function IconCheck(props) {
  return <Svg {...props}><path d="m3.6 8.4 2.8 2.8 6-6.4" /></Svg>
}

export function IconAlert(props) {
  return <Svg {...props}><path d="M8 2.8 14 13H2L8 2.8Z" /><path d="M8 6.4v3.1M8 11.4h.01" /></Svg>
}

export function IconInfo(props) {
  return <Svg {...props}><circle cx="8" cy="8" r="5.8" /><path d="M8 7.2v3.4M8 5.3h.01" /></Svg>
}

export function IconDownload(props) {
  return <Svg {...props}><path d="M8 2.8v6.6M5.4 7l2.6 2.6L10.6 7" /><path d="M3.4 11.4v1.2h9.2v-1.2" /></Svg>
}

export function IconTrash(props) {
  return <Svg {...props}><path d="M3.2 4.6h9.6M6 4.6V3.2h4v1.4M4.6 4.6l.6 8.2h5.6l.6-8.2" /><path d="M6.6 7v3.4M9.4 7v3.4" /></Svg>
}

export function IconExternal(props) {
  return <Svg {...props}><path d="M9.4 3.2h3.4v3.4M12.8 3.2 7.6 8.4" /><path d="M11.4 9.2v3.2H3.6V4.6h3.2" /></Svg>
}

export function IconSliders(props) {
  return <Svg {...props}><path d="M3 4.6h10M3 8h10M3 11.4h10" /><circle cx="6" cy="4.6" r="1.5" fill="currentColor" stroke="none" /><circle cx="10" cy="8" r="1.5" fill="currentColor" stroke="none" /><circle cx="5.2" cy="11.4" r="1.5" fill="currentColor" stroke="none" /></Svg>
}

export function IconStar({ filled = false, ...props }) {
  return (
    <Svg {...props}>
      <path
        d="m8 2.3 1.7 3.5 3.8.55-2.75 2.68.65 3.8L8 11.05 4.6 12.83l.65-3.8L2.5 6.35l3.8-.55L8 2.3Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Svg>
  )
}

export function IconPower(props) {
  return <Svg {...props}><path d="M8 2.8v5" /><path d="M5.1 4.4a5 5 0 1 0 5.8 0" /></Svg>
}

export function IconGrid(props) {
  return <Svg {...props}><rect x="2.6" y="2.6" width="4.4" height="4.4" rx="1" /><rect x="9" y="2.6" width="4.4" height="4.4" rx="1" /><rect x="2.6" y="9" width="4.4" height="4.4" rx="1" /><rect x="9" y="9" width="4.4" height="4.4" rx="1" /></Svg>
}

export function IconCommand(props) {
  return <Svg {...props}><path d="M6 2.8a1.7 1.7 0 1 1-1.7 1.7V11a1.7 1.7 0 1 0 1.7 1.7h4A1.7 1.7 0 1 0 11.7 11V4.5A1.7 1.7 0 1 0 10 2.8H6Z" /></Svg>
}

export function IconPackage(props) {
  return <Svg {...props}><path d="m8 2.4 5 2.6v6L8 13.6 3 11V5l5-2.6Z" /><path d="M3 5l5 2.6L13 5M8 7.6v6" /></Svg>
}

/** The Atlas mark used in the header, empty states, and the sidebar entry. */
export function AtlasGlyph({ size = 18, active = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="atlas-glyph"
      data-active={active ? 'true' : undefined}
    >
      <path
        d="M25.78 25.78A11 11 0 1 0 10.22 10.22"
        stroke="currentColor"
        strokeWidth={active ? 1.9 : 1.7}
        strokeLinecap="round"
        opacity={active ? 1 : 0.82}
      />
      <path
        d="M18 10.9 20.2 15.8 25.1 18 20.2 20.2 18 25.1 15.8 20.2 10.9 18 15.8 15.8Z"
        fill="currentColor"
        opacity={active ? 1 : 0.82}
      />
      <circle cx="27.2" cy="8.8" r="2" fill={active ? 'var(--dsw-alias-brand-primary, #4F6EF7)' : 'currentColor'} opacity={active ? 1 : 0.45} />
      <circle cx="8.5" cy="25.6" r="1.3" fill="currentColor" opacity={active ? 0.8 : 0.35} />
    </svg>
  )
}

/** A slightly richer mark for the workspace header and the empty inspector. */
export function AtlasMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" focusable="false">
      <path d="M25.78 25.78A11 11 0 1 0 10.22 10.22" stroke="var(--dsw-alias-brand-primary, #4F6EF7)" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M18 10.9 20.2 15.8 25.1 18 20.2 20.2 18 25.1 15.8 20.2 10.9 18 15.8 15.8Z" fill="var(--dsw-alias-brand-primary, #4F6EF7)" />
      <circle cx="27.2" cy="8.8" r="2" fill="var(--dsw-alias-brand-primary, #4F6EF7)" opacity=".45" />
      <circle cx="8.5" cy="25.6" r="1.3" fill="var(--dsw-alias-brand-primary, #4F6EF7)" opacity=".45" />
    </svg>
  )
}
