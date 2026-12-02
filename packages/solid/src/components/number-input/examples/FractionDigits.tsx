import { NumberInput } from '@destyler-kit/solid/number-input'

export function FractionDigits() {
  return (
    <NumberInput.Root
      formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 4 }}
      defaultValue="1.00"
    >
      <NumberInput.Scrubber />
      <NumberInput.Label>Label</NumberInput.Label>
      <NumberInput.Input />
      <NumberInput.Control>
        <NumberInput.DecrementTrigger>-1</NumberInput.DecrementTrigger>
        <NumberInput.IncrementTrigger>+1</NumberInput.IncrementTrigger>
      </NumberInput.Control>
    </NumberInput.Root>
  )
}
