
import { $then } from 'bind:utils'
import { usesTemporalPolyfill } from '@/env'
export { T as Temporal }; let T
export let Intl, toTemporalInstant
export let ready
if (typeof Temporal === 'object' && Temporal != null) {
  T = Temporal
} else {
  const mod = usesTemporalPolyfill
    ? import('temporal-polyfill')
    : import('./dep-temporal')
  ready = $then(mod, $ => {
    void ({ Temporal: T, Intl, toTemporalInstant } = $)
    globalThis.TemporalPolyfill = T
  })
}
