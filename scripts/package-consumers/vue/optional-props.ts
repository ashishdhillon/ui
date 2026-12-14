import { Button } from "@ui-sdk/vue/button"
import { Dialog } from "@ui-sdk/vue/dialog"
import { Input } from "@ui-sdk/vue/input"
import { Switch } from "@ui-sdk/vue/switch"
import { TabsTab } from "@ui-sdk/vue/tabs"

const save: InstanceType<typeof Button>["$props"] = { disabled: undefined }
const dialog: InstanceType<typeof Dialog>["$props"] = { open: undefined }
const name: InstanceType<typeof Input>["$props"] = { value: undefined }
const alerts: InstanceType<typeof Switch>["$props"] = {
  checked: undefined,
  onCheckedChange: undefined,
}
const account: InstanceType<typeof TabsTab>["$props"] = {
  value: "account",
  disabled: undefined,
}
// @ts-expect-error A tab still needs a value.
const missing: InstanceType<typeof TabsTab>["$props"] = { value: undefined }

export { account, alerts, dialog, name, save }
