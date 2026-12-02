import { EnvironmentProvider } from '@destyler-kit/solid/environment'

export function App() {
  return (
    <iframe title="IFrame Context">
      <EnvironmentProvider>{/* Your App */}</EnvironmentProvider>
    </iframe>
  )
}
