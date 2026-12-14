import { Button } from "@ui-sdk/react/button"
import { FileInputItem } from "@ui-sdk/react/file-input"
import { Input } from "@ui-sdk/react/input"
import { Switch } from "@ui-sdk/react/switch"
import { Tabs, TabsTab } from "@ui-sdk/react/tabs"

function Settings(props: {
  disabled?: boolean
  checked?: boolean
  value?: string
  onChange?: (value: string) => void
  className?: string
  loop?: boolean
  onSave?: () => void
}) {
  return (
    <>
      <Button disabled={props.disabled} onClick={props.onSave}>
        Save
      </Button>
      <Switch checked={props.checked} aria-label="Notifications" />
      <Input
        value={props.value}
        onValueChange={props.onChange}
        aria-label="Name"
      />
      <Tabs loop={props.loop}>
        <TabsTab
          value="account"
          disabled={props.disabled}
          className={props.className}
        >
          Account
        </TabsTab>
      </Tabs>
    </>
  )
}

;<FileInputItem file={undefined} />
// @ts-expect-error A tab still needs a value.
;<TabsTab value={undefined} />
// @ts-expect-error A switch takes a boolean, not a string.
;<Switch checked="yes" />

export { Settings }
