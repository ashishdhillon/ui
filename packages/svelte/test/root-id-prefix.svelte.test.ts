import { flushSync, mount, unmount } from "svelte"
import { expect, test } from "vitest"
import App from "./apps/root-id-prefix-app.svelte"
import FieldApp from "./apps/root-id-field-app.svelte"
import LabelApp from "./apps/root-id-label-app.svelte"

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

test("an author's aria-label beats the label a root's id starts, unless the label has its own id", async () => {
  for (const [labelId, expected] of [
    [undefined, null],
    ["country-name", "country-name"],
  ] as const) {
    const target = document.body.appendChild(document.createElement("div"))
    const app = mount(LabelApp, { target, props: { labelId } })
    flushSync()
    await new Promise((resolve) => setTimeout(resolve, 10))
    const trigger = target.querySelector("button")!
    expect(trigger.getAttribute("aria-labelledby")).toBe(expected)
    expect(trigger.getAttribute("aria-label")).toBe("Pick where you live")
    unmount(app)
    target.remove()
  }
})

test("a field's label names a control whose root has an id over the control's own label", async () => {
  const target = document.body.appendChild(document.createElement("div"))
  const app = mount(FieldApp, { target })
  flushSync()
  await new Promise((resolve) => setTimeout(resolve, 10))
  expect(target.querySelector("button")?.getAttribute("aria-labelledby")).toBe(
    "where"
  )
  expect(target.querySelector("input")?.getAttribute("aria-labelledby")).toBe(
    "town"
  )
  unmount(app)
  target.remove()
})
