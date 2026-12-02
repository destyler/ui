# Destyler Kit for Svelte

Unstyled, accessible Svelte 5 components powered by the `@destyler/*` state machines.

## Installation

```bash
pnpm add @destyler-kit/svelte
```

Destyler Kit requires Svelte 5.29 or newer.

## Quick start

```svelte
<script lang="ts">
  import { Checkbox } from '@destyler-kit/svelte'

  let checked = $state(false)
</script>

<Checkbox.Root bind:checked>
  <Checkbox.Control>
    <Checkbox.Indicator>✓</Checkbox.Indicator>
  </Checkbox.Control>
  <Checkbox.Label>Accept terms</Checkbox.Label>
  <Checkbox.HiddenInput />
</Checkbox.Root>
```

The package exposes the same component catalog as `@destyler-kit/react` and `@destyler-kit/vue`, with Svelte bindings such as `bind:checked`, `bind:open`, and `bind:value`.

Components are unstyled. Style their stable `data-scope`, `data-part`, and state attributes, or compose your own element with the `asChild` snippet.

```css
[data-scope='checkbox'][data-part='control'] {
  border: 1px solid currentColor;
  border-radius: 0.25rem;
}

[data-scope='checkbox'][data-part='control'][data-state='checked'] {
  background: currentColor;
}
```

All component families are available from the root package or from a tree-shakable subpath:

```ts
import { Checkbox } from '@destyler-kit/svelte'
import { Checkbox as CheckboxFromSubpath } from '@destyler-kit/svelte/checkbox'
```

Runtime helpers are exported from the root package and dedicated subpaths, including `ClientOnly`, `EnvironmentProvider`, `FocusTrap`, `Format`, `Frame`, `Highlight`, and `LocaleProvider`.

See the [Destyler Kit documentation](https://ui.destyler.org/overview/getting-started/) for component examples, API tables, and provider guides.

## Tree branch triggers

`Tree.BranchTrigger` now renders a `div` with `role="button"`, matching the other frameworks. Inside `Tree.BranchControl`, it handles pointer expansion while the branch control owns keyboard navigation and the tree's roving tab stop.

Its public props and event `currentTarget` types now describe `HTMLDivElement`. Consumers that previously relied on the native button default or button-only attributes must use explicit `asChild` composition and adapt the snippet props to their chosen element's types. Caller overrides are preserved; adding a focusable child or `tabindex` remains the caller's accessibility responsibility and can introduce extra tab stops or nested interactive controls.
