<!--
@component
Radios that share one value, with one tab stop and arrow keys between them.
@stable
-->
<script lang="ts" generics="T extends string = string">
  import type { ChangeDetails } from "@ui-sdk/core"
  import {
    radioGroup as radioGroupPrimitive,
    type RadioGroupController,
    type RadioGroupState,
    type RadioGroupValueChangeReason,
  } from "@ui-sdk/core/radio"
  import { setContext } from "svelte"
  import { sameShape } from "../bindable.svelte"
  import { useField, useJoinField } from "../field/context"
  import Part from "../part.svelte"
  import { readOnlyOf } from "../text-control"
  import {
    useHandlePart,
    usePrimitive,
    wrapPart,
    type PartProps,
  } from "../use-primitive.svelte"
  import { GroupFieldKey, RadioGroupKey } from "./context"

  type Details = ChangeDetails<RadioGroupValueChangeReason>

  let {
    value = $bindable(),
    defaultValue,
    disabled,
    readOnly,
    required,
    name,
    form,
    loop,
    controller,
    debug,
    onValueChange,
    ...rest
  }: PartProps<"div", RadioGroupState> & {
    /** The checked value, or null. Bind it with `bind:value` to control the group. */
    value?: T | null | undefined
    /** The checked value at first, when uncontrolled. A form reset returns to it. */
    defaultValue?: T | null | undefined
    /** Disables every radio in the group. */
    disabled?: boolean | undefined
    /** Keeps the radios focusable and submitted, but stops changes. */
    readOnly?: boolean | undefined
    /** Blocks form submission until a radio is checked. */
    required?: boolean | undefined
    /** The name the value submits under. */
    name?: string | undefined
    /** The id of a form to belong to, when it isn't inside that form. */
    form?: string | undefined
    /** Whether arrow keys wrap around at the ends. */
    loop?: boolean | undefined
    /** Drives the group from anywhere. Create one with `createRadioGroupController()`. */
    controller?: RadioGroupController<T> | undefined
    /** Logs every state change with its reason. */
    debug?: boolean | undefined
    /** Runs when a radio or a form reset wants to change the value. `details.cancel()` stops it. */
    onValueChange?: ((value: T | null, details: Details) => void) | undefined
  } = $props()

  const id = $props.id()
  setContext(GroupFieldKey, useField())
  const field = useJoinField()
  const group = usePrimitive(radioGroupPrimitive, () => ({
    id,
    get value() {
      return value
    },
    defaultValue,
    disabled: disabled || field?.disabled(),
    readOnly: readOnlyOf(readOnly, rest),
    required,
    name: name ?? field?.name(),
    form,
    loop,
    controller: controller as RadioGroupController | undefined,
    debug,
    onValueChange: (next: string | null, details: Details) => {
      // The callback runs first, so a cancel there keeps `value`, and a value the parent sets there wins.
      const before = value
      onValueChange?.(next as T | null, details)
      if (!details.canceled && sameShape(value, before)) {
        value = next as T | null
      }
    },
  }))
  setContext(RadioGroupKey, group)
  const root = useHandlePart(group, "group")
  const control = field?.control(
    () => rest.id,
    () => rest["aria-describedby"],
    () => rest["aria-label"]
  )
</script>

<Part tag="div" part={wrapPart(root, control)} props={rest} />
