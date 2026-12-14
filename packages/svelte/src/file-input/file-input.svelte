<!--
@component
The root: it holds the files, and renders the hidden file input that opens
the picker and that a form submits.
@stable
-->
<script lang="ts">
  import type { CommitDetails } from "@ui-sdk/core"
  import {
    fileInput as fileInputPrimitive,
    type FileInputChange,
    type FileInputController,
    type FileInputOptions,
    type FileInputState,
    type FileInputValueChangeDetails,
    type FileInputValueChangeReason,
    type FileRejection,
  } from "@ui-sdk/core/file-input"
  import { sameShape } from "../bindable.svelte"
  import { useJoinField } from "../field/context"
  import Part from "../part.svelte"
  import { provideInstance } from "../instance"
  import { useControllerEntry } from "../popup.svelte"
  import {
    useHandlePart,
    usePrimitive,
    type PartProps,
  } from "../use-primitive.svelte"

  type RejectDetails = CommitDetails<FileInputValueChangeReason>

  let {
    value = $bindable(),
    defaultValue,
    accept,
    multiple,
    directory,
    capture,
    maxFiles,
    maxSize,
    minSize,
    validate,
    name,
    form,
    required,
    disabled,
    announcement,
    controller,
    debug,
    onValueChange,
    onReject,
    render,
    children,
    ...rest
  }: PartProps<"div", FileInputState> & {
    /** The files. Bind them with `bind:value`, or pass them to control the file input. */
    value?: File[] | undefined
    /** The files at first, when uncontrolled. A form reset returns to them. */
    defaultValue?: File[] | undefined
    /** Which files it takes, like the native attribute: MIME types, extensions, or both, as a string or a list. */
    accept?: FileInputOptions["accept"] | undefined
    /** Holds more than one file. New files join the ones it has, up to `maxFiles` in all. Without it, a new file replaces the one it has. */
    multiple?: boolean | undefined
    /** Picks a whole folder, with every file inside it. Turns on `multiple`. */
    directory?: boolean | undefined
    /** Opens the camera on phones instead of the files: `"user"` for the front camera, `"environment"` for the back one, or `true` for the default one. */
    capture?: FileInputOptions["capture"] | undefined
    /** How many files it holds at most. */
    maxFiles?: number | undefined
    /** The largest file it takes, in bytes. */
    maxSize?: number | undefined
    /** The smallest file it takes, in bytes. */
    minSize?: number | undefined
    /** Your own check of each file. Return a reason, or a list of them, to reject it. */
    validate?: FileInputOptions["validate"] | undefined
    /** The name the files submit under. Without one, nothing is submitted. */
    name?: string | undefined
    /** The id of a form to belong to, when it isn't inside that form. */
    form?: string | undefined
    /** Blocks form submission until it holds a file, with the browser's own message. */
    required?: boolean | undefined
    /** Disables it like a native control: the trigger can't be focused or used, drops and pastes are ignored, and nothing is submitted. */
    disabled?: boolean | undefined
    /** What screen readers hear after a change. Return null for nothing. */
    announcement?:
      ((change: FileInputChange) => string | null | undefined) | undefined
    /** Adds and removes files from anywhere, and connects triggers outside the file input. Create one with `createFileInputController()`. */
    controller?: FileInputController | undefined
    /** Logs every change with its reason. */
    debug?: boolean | undefined
    /** Runs when files are added or removed, with what changed in the details. `details.cancel()` stops it. */
    onValueChange?:
      | ((value: File[], details: FileInputValueChangeDetails) => void)
      | undefined
    /** Runs when files fail the checks, after `onValueChange`, with every reason each failed, even when none were accepted. */
    onReject?:
      ((rejected: FileRejection[], details: RejectDetails) => void) | undefined
  } = $props()

  const id = $props.id()
  const field = useJoinField()
  const fileInput = usePrimitive(fileInputPrimitive, () => ({
    id,
    get value() {
      return value
    },
    defaultValue,
    accept,
    multiple,
    directory,
    capture,
    maxFiles,
    maxSize,
    minSize,
    validate,
    name: name ?? field?.name(),
    form,
    required,
    disabled: disabled || field?.disabled(),
    announcement,
    controller,
    debug,
    onValueChange: (next: File[], details: FileInputValueChangeDetails) => {
      // The callback runs first, so a cancel there keeps `value`, and a value the parent sets there wins.
      const before = value
      onValueChange?.(next, details)
      if (!details.canceled && sameShape(value, before)) {
        value = next
      }
    },
    onReject,
  }))
  provideInstance(fileInputPrimitive, fileInput)
  useControllerEntry(() => controller, fileInput)
  const root = useHandlePart(fileInput, "root")
  const input = useHandlePart(fileInput, "input")
</script>

<!-- The hidden input lives inside the root. A render snippet gets only your children, so the input goes beside it then: it renders once, whether or not the snippet renders them. -->
{#snippet content(state: FileInputState)}
  {@render children?.(state)}<input {...input.slot()} />
{/snippet}

<Part
  tag="div"
  part={root}
  props={{ ...rest, render, children: render ? children : content }}
/>{#if render}
  <input {...input.slot()} />
{/if}
