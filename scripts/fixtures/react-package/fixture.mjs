import { Collapsible, Toggle } from '@destyler-kit/react'
import { createElement, useEffect } from 'react'

export function Fixture({ onPressedChange, onOpenChange, onHydrated } = {}) {
  useEffect(() => onHydrated?.(), [onHydrated])
  return createElement('main', null, createElement(Toggle.Root, { id: 'packed-toggle', onPressedChange }, createElement(Toggle.Indicator, null, 'Pressed'), 'Toggle'), createElement(Collapsible.Root, { id: 'packed-collapsible', onOpenChange }, createElement(Collapsible.Trigger, null, 'Details'), createElement(Collapsible.Content, null, 'Packed consumer content')))
}
