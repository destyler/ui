import { Toggle } from '@destyler-kit/solid/toggle'
import { BoldIcon } from 'lucide-solid'

export function Disabled() {
  return (
    <Toggle.Root disabled>
      <BoldIcon />
    </Toggle.Root>
  )
}
