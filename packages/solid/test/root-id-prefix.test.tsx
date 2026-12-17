import { collapsible } from "@ui-sdk/core/collapsible"
import { render } from "@solidjs/web"
import { flush } from "solid-js"
import { afterEach, expect, test } from "vitest"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
} from "../src/combobox"
import { Field, FieldLabel } from "../src/field"
import { Listbox, ListboxItem } from "../src/listbox"
import { createParts } from "../src/primitive"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
} from "../src/select"
import { Tabs, TabsList, TabsPanel, TabsTab } from "../src/tabs"

let dispose = () => {}
afterEach(() => {
  dispose()
  document.body.replaceChildren()
})

test("a listbox's, a select's, a combobox's and a createParts root's id start their parts' ids", async () => {
  const target = document.body.appendChild(document.createElement("div"))
  dispose = render(
    () => (
      <>
        <Listbox id="fruit" aria-label="Fruit">
          <ListboxItem value="apple">Apple</ListboxItem>
        </Listbox>
        <Select id="country" defaultOpen>
          <SelectTrigger aria-label="Country" />
          <SelectContent>
            <SelectItem value="fr">France</SelectItem>
          </SelectContent>
        </Select>
        <Combobox id="city" defaultOpen>
          <ComboboxInput aria-label="City" />
          <ComboboxContent>
            <ComboboxItem value="paris">Paris</ComboboxItem>
          </ComboboxContent>
        </Combobox>
        <Tabs id="settings" defaultValue="a">
          <TabsList aria-label="Settings">
            <TabsTab value="a">A</TabsTab>
          </TabsList>
          <TabsPanel value="a">Panel</TabsPanel>
        </Tabs>
      </>
    ),
    target
  )
  flush()
  await new Promise((resolve) => setTimeout(resolve, 10))
  flush()
  expect(target.querySelector('[role="listbox"]')?.id).toBe("fruit")
  expect(
    [...document.querySelectorAll('[role="option"]')].map((el) => el.id)
  ).toEqual(["fruit-option-apple", "country-option-fr", "city-option-paris"])
  expect(target.querySelector('[role="tab"]')?.id).toBe("settings-tab-a")
  expect(document.querySelectorAll("#settings")).toHaveLength(1)
})

test("a createParts root without a tag takes an id", () => {
  const Details = createParts(collapsible, {
    trigger: "button",
    panel: "div",
  })
  const target = document.body.appendChild(document.createElement("div"))
  dispose = render(
    () => (
      <Details.Root id="shipping" defaultOpen>
        <Details.Trigger>Shipping</Details.Trigger>
        <Details.Panel>Two days</Details.Panel>
      </Details.Root>
    ),
    target
  )
  flush()
  expect(target.querySelector("button")?.getAttribute("aria-controls")).toBe(
    "shipping-panel"
  )
})

test("a field's label names a control whose root has an id over the control's own label", async () => {
  const target = document.body.appendChild(document.createElement("div"))
  dispose = render(
    () => (
      <>
        <Field>
          <FieldLabel id="where">Where</FieldLabel>
          <Select id="country">
            <SelectLabel>Country</SelectLabel>
            <SelectTrigger />
            <SelectContent>
              <SelectItem value="fr">France</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel id="town">Town</FieldLabel>
          <Combobox id="city">
            <ComboboxLabel>City</ComboboxLabel>
            <ComboboxInput />
            <ComboboxContent>
              <ComboboxItem value="paris">Paris</ComboboxItem>
            </ComboboxContent>
          </Combobox>
        </Field>
      </>
    ),
    target
  )
  flush()
  await new Promise((resolve) => setTimeout(resolve, 10))
  expect(target.querySelector("button")!.getAttribute("aria-labelledby")).toBe(
    "where"
  )
  expect(target.querySelector("input")!.getAttribute("aria-labelledby")).toBe(
    "town"
  )
})
