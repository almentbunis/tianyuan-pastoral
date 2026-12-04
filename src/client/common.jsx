/** Small presentational primitives shared by the workspace and its inspector. */

import { useEffect, useState } from 'react'
import { initials } from './helpers.js'

export function Tag({ tone = 'neutral', children }) {
  return <span className="atlas-tag" data-tone={tone}>{children}</span>
}

export function PluginIcon({ src, title, size = 36 }) {
  const [failed, setFailed] = useState(undefined)
  useEffect(() => { setFailed(undefined) }, [src])
  if (src === undefined || src === null || src === '' || failed === src) {
    return (
      <span className="atlas-icon-fallback" style={{ width: size, height: size }} aria-hidden="true">
        {initials(title)}
      </span>
    )
  }
  return (
    <img
      className="atlas-icon"
      src={src}
      width={size}
      height={size}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => { setFailed(src) }}
    />
  )
}

export function Switch({ checked, disabled, label, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="atlas-switch"
      data-on={checked ? 'true' : undefined}
      disabled={disabled}
      onClick={() => { onChange(!checked) }}
    >
      <span className="atlas-switch-knob" aria-hidden="true" />
    </button>
  )
}
