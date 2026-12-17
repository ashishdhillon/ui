// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest"
import { createApp, createSSRApp, h, type App } from "vue"
import { renderToString } from "vue/server-renderer"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  Field,
  FieldLabel,
  Listbox,
  ListboxItem,
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from "../src"

Element.prototype.getAnimations ??= () => []

const apps: App[] = []

afterEach(() => {
  apps.splice(0).forEach((app) => app.unmount())
  document.body.replaceChildren()
})

const mount = async (render: () => unknown) => {
  const el = document.body.appendChild(document.createElement("div"))
  const app = createApp({ render })
  apps.push(app)
  app.mount(el)
  await new Promise((resolve) => setTimeout(resolve, 10))
  return el
}

const listbox = () =>
  h(Listbox, { id: "fruit", "aria-label": "Fruit" }, () =>
    h(ListboxItem, { value: "apple" }, () => "Apple")
  )

test("a listbox's id starts its options' ids, on the server too", async () => {
  expect(await renderToString(createSSRApp({ render: listbox }))).toContain(
    'id="fruit-option-apple"'
  )
  const el = await mount(listbox)
  expect(el.querySelector('[role="listbox"]')?.id).toBe("fruit")
  expect(el.querySelector('[role="option"]')?.id).toBe("fruit-option-apple")
})

test("a select's and a combobox's id start their options' ids", async () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
  await mount(() => [
    h(Select, { id: "country", defaultOpen: true }, () => [
      h(SelectTrigger, { "aria-label": "Country" }),
      h(SelectContent, null, () =>
        h(SelectItem, { value: "fr" }, () => "France")
      ),
    ]),
    h(Combobox, { id: "city", defaultOpen: true }, () => [
      h(ComboboxInput, { "aria-label": "City" }),
      h(ComboboxContent, null, () =>
        h(ComboboxItem, { value: "paris" }, () => "Paris")
      ),
    ]),
  ])
  const ids = [...document.querySelectorAll('[role="option"]')].map(
    (el) => el.id
  )
  expect(ids).toEqual(["country-option-fr", "city-option-paris"])
  expect(warn).not.toHaveBeenCalled()
  warn.mockRestore()
})

test("a root made by createParts takes its id as the start of its parts' ids", async () => {
  const el = await mount(() =>
    h(Tabs, { id: "settings", defaultValue: "a" }, () => [
      h(TabsList, { "aria-label": "Settings" }, () =>
        h(TabsTab, { value: "a" }, () => "A")
      ),
      h(TabsPanel, { value: "a" }, () => "Panel"),
    ])
  )
  expect(el.querySelector('[role="tab"]')?.id).toBe("settings-tab-a")
  expect(el.querySelectorAll("#settings")).toHaveLength(1)
})

test("an author's aria-label still beats the label a root's id starts", async () => {
  const el = await mount(() =>
    h(Select, { id: "country" }, () => [
      h(SelectLabel, null, () => "Country"),
      h(SelectTrigger, { "aria-label": "Pick where you live" }),
      h(SelectContent, null, () =>
        h(SelectItem, { value: "fr" }, () => "France")
      ),
    ])
  )
  const trigger = el.querySelector("button")!
  expect(trigger.getAttribute("aria-labelledby")).toBeNull()
  expect(trigger.getAttribute("aria-label")).toBe("Pick where you live")
})

test("a field's label names a select whose root has an id over its own label", async () => {
  const el = await mount(() =>
    h(Field, null, () => [
      h(FieldLabel, { id: "where" }, () => "Where"),
      h(Select, { id: "country" }, () => [
        h(SelectLabel, null, () => "Country"),
        h(SelectTrigger),
        h(SelectContent, null, () =>
          h(SelectItem, { value: "fr" }, () => "France")
        ),
      ]),
    ])
  )
  expect(el.querySelector("button")!.getAttribute("aria-labelledby")).toBe(
    "where"
  )
})
