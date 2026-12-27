import { useSyncExternalStore } from 'react'
import { registerSW } from 'virtual:pwa-register'

export const IS_SINGLE_FILE = import.meta.env.MODE === 'single'

export const isInstalled = () =>
  matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

interface PwaStatus { offlineReady: boolean; updateReady: boolean }
let status: PwaStatus = { offlineReady: false, updateReady: false }
const listeners = new Set<() => void>()
const change = (patch: Partial<PwaStatus>) => {
  status = { ...status, ...patch }
  listeners.forEach((fn) => fn())
}

let applyUpdate: ((reload?: boolean) => Promise<void>) | undefined

export function setupPwa() {
  if (IS_SINGLE_FILE) return
  applyUpdate = registerSW({
    onOfflineReady: () => change({ offlineReady: true }),
    onNeedRefresh: () => change({ updateReady: true }),
  })
  void navigator.serviceWorker?.getRegistration().then((r) => { if (r?.active) change({ offlineReady: true }) })
}

export const installUpdate = () => applyUpdate?.(true)

export const usePwaStatus = () =>
  useSyncExternalStore((fn) => { listeners.add(fn); return () => listeners.delete(fn) }, () => status)
