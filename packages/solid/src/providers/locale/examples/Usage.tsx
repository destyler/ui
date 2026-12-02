import { useLocaleContext } from '@destyler-kit/solid/locale'

export function Usage() {
  const locale = useLocaleContext()

  return <pre>{JSON.stringify(locale(), null, 2)}</pre>
}
