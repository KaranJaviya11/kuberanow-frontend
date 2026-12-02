'use client'

import { useSyncExternalStore } from 'react'

const format = () =>
  new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  })

// The date is rendered in the browser so the cached HTML never shows a stale day.
export function TodayDate() {
  const today = useSyncExternalStore(
    () => () => {},
    format,
    () => '',
  )
  return <p className="hidden text-sm text-muted sm:block">{today}</p>
}
