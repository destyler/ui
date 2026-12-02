import { Toggle } from '@destyler-kit/solid/toggle'
import { BoldIcon } from 'lucide-solid'

export function InitialValue() {
  return (
    <Toggle.Root defaultPressed>
      <BoldIcon />
    </Toggle.Root>
  )
}
