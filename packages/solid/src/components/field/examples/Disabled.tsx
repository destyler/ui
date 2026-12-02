import { Field } from '@destyler-kit/solid/field'

export function Disabled() {
  return (
    <Field.Root disabled>
      <Field.Label>Label</Field.Label>
      <Field.Input />
      <Field.HelperText>Some additional Info</Field.HelperText>
      <Field.ErrorText>Error Info</Field.ErrorText>
    </Field.Root>
  )
}
