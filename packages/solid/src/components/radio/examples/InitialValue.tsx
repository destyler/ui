import { Radio } from '@destyler-kit/solid/radio'
import { Index } from 'solid-js'

export function InitialValue() {
  const frameworks = ['React', 'Solid', 'Vue']

  return (
    <Radio.Root defaultValue="Solid">
      <Radio.Label>Framework</Radio.Label>
      <Index each={frameworks}>
        {framework => (
          <Radio.Item value={framework()}>
            <Radio.ItemText>{framework()}</Radio.ItemText>
            <Radio.ItemControl />
            <Radio.ItemHiddenInput />
          </Radio.Item>
        )}
      </Index>
    </Radio.Root>
  )
}
