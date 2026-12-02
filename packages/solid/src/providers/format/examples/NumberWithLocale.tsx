import { Format } from '@destyler-kit/solid/format'
import { LocaleProvider } from '@destyler-kit/solid/locale'

export function NumberWithLocale() {
  return (
    <LocaleProvider locale="de-DE">
      <Format.Number value={1450.45} />
    </LocaleProvider>
  )
}
