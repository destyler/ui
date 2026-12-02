import { Format } from '@destyler-kit/solid/format'

export function NumberWithCompact() {
  return <Format.Number value={1500000} notation="compact" compactDisplay="short" />
}
