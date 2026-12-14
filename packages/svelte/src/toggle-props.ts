/** Props a checkbox and a switch share. */
type ToggleProps = {
  /** Disables it like a native control: it can't be focused or changed, and isn't submitted. */
  disabled?: boolean | undefined
  /** Keeps it focusable and submitted, but stops changes. */
  readOnly?: boolean | undefined
  /** Blocks form submission until it's checked, with the browser's own message. */
  required?: boolean | undefined
  /** The name it submits under. Without one, it submits nothing. */
  name?: string | undefined
  /** What it submits while checked. */
  value?: string | undefined
  /** The id of a form to belong to, when it isn't inside that form. */
  form?: string | undefined
  /** Logs every state change with its reason. */
  debug?: boolean | undefined
}

export { type ToggleProps }
