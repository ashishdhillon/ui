<!--
@component
A submenu. Put its `MenuSubTrigger` and `MenuSubContent` inside, in a menu's content.
@stable
-->
<script lang="ts">
  import type { ChangeDetails } from "@ui-sdk/core"
  import {
    menu as menuPrimitive,
    type MenuController,
    type MenuOpenChangeReason,
  } from "@ui-sdk/core/menu"
  import type { Snippet } from "svelte"
  import { sameShape } from "../bindable.svelte"
  import { provideInstance, useHandle } from "../instance"
  import { usePrimitive } from "../use-primitive.svelte"

  type OpenDetails = ChangeDetails<MenuOpenChangeReason>

  let {
    open = $bindable(),
    defaultOpen,
    delay,
    loop,
    controller,
    debug,
    onOpenChange,
    onOpenChangeComplete,
    children,
  }: {
    /** Whether the submenu is open. Bind it with `bind:open` to control the submenu. */
    open?: boolean | undefined
    /** Whether the submenu starts open, when uncontrolled. */
    defaultOpen?: boolean | undefined
    /** Milliseconds the pointer rests on a submenu trigger inside before its submenu opens. */
    delay?: number | undefined
    /** Whether arrow keys wrap from the last item to the first. */
    loop?: boolean | undefined
    /** Opens, closes and inspects the submenu. Create one with `createMenuController()`. Triggers outside the menu can't connect to it. */
    controller?: MenuController<any> | undefined
    /** Logs every state change with its reason. */
    debug?: boolean | undefined
    /** Runs when the submenu wants to open or close. `details.cancel()` stops it. */
    onOpenChange?: ((open: boolean, details: OpenDetails) => void) | undefined
    /** Runs once the submenu has finished opening or closing, after any animation. */
    onOpenChangeComplete?: ((open: boolean) => void) | undefined
    children?: Snippet | undefined
  } = $props()

  const parent = useHandle(menuPrimitive)
  const id = $props.id()
  const menu = usePrimitive(menuPrimitive, () => ({
    id,
    get open() {
      return open
    },
    defaultOpen,
    delay,
    loop,
    controller,
    debug,
    parent: parent.api,
    onOpenChange: (next: boolean, details: OpenDetails) => {
      // The callback runs first, so a cancel there keeps `open`, and a value the parent sets there wins.
      const before = open
      onOpenChange?.(next, details)
      if (!details.canceled && sameShape(open, before)) {
        open = next
      }
    },
    onOpenChangeComplete,
  }))
  provideInstance(menuPrimitive, menu)
</script>

{@render children?.()}
