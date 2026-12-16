import { render } from "svelte/server"
import { expect, test } from "vitest"
import App from "./apps/root-id-prefix-app.svelte"

test("a root's id starts its parts' ids on the server", () => {
  const { body } = render(App)
  expect(body).toContain('id="fruit-option-apple"')
  expect(body).toContain('id="details-trigger"')
})
