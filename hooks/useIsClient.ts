import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * Returns false on the server and during hydration, true afterwards.
 * Use it to defer client-only output without a setState in an effect.
 */
export default function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
