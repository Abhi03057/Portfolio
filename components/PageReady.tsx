'use client'
import { useEffect } from 'react'
import { setApp, setReady } from '@/lib/os'
import type { AppId } from '@/lib/apps'

/**
 * Pages other than the home page have no boot screen, so nothing would mark the
 * desktop as "ready" (the dock and the reveal animations wait for that). This does,
 * and tells the menu bar and dock which app the page belongs to.
 */
export default function PageReady({ app }: { app: AppId }) {
  useEffect(() => {
    setReady()
    setApp(app)
  }, [app])
  return null
}
