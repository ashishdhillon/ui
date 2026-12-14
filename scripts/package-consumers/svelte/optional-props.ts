import { Button } from "@ui-sdk/svelte/button"
import { Input } from "@ui-sdk/svelte/input"
import { Switch } from "@ui-sdk/svelte/switch"
import type { ComponentProps } from "svelte"

const save: ComponentProps<typeof Button> = {
  disabled: undefined,
  onclick: undefined,
  render: undefined,
}
const name: ComponentProps<typeof Input> = { value: undefined }
const alerts: ComponentProps<typeof Switch> = { checked: undefined }

export { alerts, name, save }
