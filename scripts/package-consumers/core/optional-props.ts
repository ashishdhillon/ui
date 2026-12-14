import { createChange, type PrimitiveContext } from "@ui-sdk/core"
import { button, type ButtonOptions } from "@ui-sdk/core/button"
import { switchPrimitive, type SwitchOptions } from "@ui-sdk/core/switch"
import type { TabsTabProps } from "@ui-sdk/core/tabs"

const save: ButtonOptions = { disabled: undefined, debug: undefined }
button({ id: "save", ...save })
switchPrimitive({
  id: "alerts",
  checked: undefined,
  onCheckedChange: undefined,
})
const account: TabsTabProps = { value: "account", disabled: undefined }

// @ts-expect-error An instance needs its own id.
button({ id: undefined })

declare const context: PrimitiveContext<
  SwitchOptions,
  { checked: boolean },
  "root"
>
const change = createChange(context)
change("checked", true, { reason: "press" })
// @ts-expect-error A switch can't change for this reason.
change("checked", false, { reason: "escape-key" })

export { account }
