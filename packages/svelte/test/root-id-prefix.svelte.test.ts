import { flushSync, mount, unmount } from "svelte"
import { expect, test } from "vitest"
import App from "./apps/root-id-prefix-app.svelte"

Element.prototype.getAnimations ??= () => []

test("a listbox's, a select's, a combobox's and a createParts root's id start their parts' ids", async () => {
  const target = document.body.appendChild(document.createElement("div"))
  const app = mount(App, { target, props: { popups: true } })
  flushSync()
  await new Promise((resolve) => setTimeout(resolve, 10))
  expect(target.querySelector('[role="listbox"]')?.id).toBe("fruit")
  expect(
    [...document.querySelectorAll('[role="option"]')].map((el) => el.id)
  ).toEqual(["fruit-option-apple", "country-option-fr", "city-option-paris"])
  expect(target.querySelector("button")?.id).toBe("details-trigger")
  expect(document.querySelectorAll("#details")).toHaveLength(1)
  unmount(app)
  target.remove()
})
