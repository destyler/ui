import { EnvironmentProvider } from '@destyler-kit/solid/environment'
import { Usage } from './Usage'

export function Basic() {
  return (
    <EnvironmentProvider>
      <Usage />
    </EnvironmentProvider>
  )
}
