// @vitest-environment jsdom
import { collapsible } from "@ui-sdk/core/collapsible"
import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test } from "vitest"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
} from "../src/combobox"
import { Field, FieldLabel } from "../src/field"
import { useFieldControl } from "../src/field-context"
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

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
Element.prototype.getAnimations ??= () => []

const roots: Root[] = []

afterEach(async () => {
  await act(async () => roots.splice(0).forEach((root) => root.unmount()))
  document.body.replaceChildren()
})

const mount = async (node: React.ReactNode) => {
  const container = document.body.appendChild(document.createElement("div"))
  const root = createRoot(container)
  roots.push(root)
  await act(async () => root.render(node))
  return container
}

test("a listbox's id starts its options' ids, on the server too", async () => {
  const listbox = (
    <Listbox id="fruit" aria-label="Fruit">
      <ListboxItem value="apple">Apple</ListboxItem>
    </Listbox>
  )
  expect(renderToString(listbox)).toContain('id="fruit-option-apple"')
  const container = await mount(listbox)
  expect(container.querySelector('[role="listbox"]')?.id).toBe("fruit")
  expect(container.querySelector('[role="option"]')?.id).toBe(
    "fruit-option-apple"
  )
})

test("a select's and a combobox's id start their options' ids", async () => {
  await mount(
    <>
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
    </>
  )
  await act(async () => new Promise((resolve) => setTimeout(resolve, 10)))
  const ids = [...document.querySelectorAll('[role="option"]')].map(
    (el) => el.id
  )
  expect(ids).toEqual(["country-option-fr", "city-option-paris"])
})

test("a root made by createParts takes its id as the start of its parts' ids", async () => {
  const container = await mount(
    <Tabs id="settings" defaultValue="a">
      <TabsList aria-label="Settings">
        <TabsTab value="a">A</TabsTab>
      </TabsList>
      <TabsPanel value="a">Panel</TabsPanel>
    </Tabs>
  )
  expect(container.querySelector('[role="tab"]')?.id).toBe("settings-tab-a")
  expect(container.querySelectorAll("#settings")).toHaveLength(1)
})

test("a createParts root with no element of its own takes an id", async () => {
  const { Root, Trigger } = createParts(collapsible, { trigger: "button" })
  const container = await mount(
    <Root id="details">
      <Trigger>More</Trigger>
    </Root>
  )
  expect(container.querySelector("button")?.id).toBe("details-trigger")
})

test("an author's aria-label still beats the label a root's id starts", async () => {
  const container = await mount(
    <Select id="country">
      <SelectLabel>Country</SelectLabel>
      <SelectTrigger aria-label="Pick where you live" />
      <SelectContent>
        <SelectItem value="fr">France</SelectItem>
      </SelectContent>
    </Select>
  )
  const trigger = container.querySelector("button")!
  expect(trigger.getAttribute("aria-labelledby")).toBeNull()
  expect(trigger.getAttribute("aria-label")).toBe("Pick where you live")
})

test("a label the author gave an id under a root's id still names the trigger", async () => {
  const container = await mount(
    <Select id="country">
      <SelectLabel id="country-name">Country</SelectLabel>
      <SelectTrigger aria-label="Pick where you live" />
      <SelectContent>
        <SelectItem value="fr">France</SelectItem>
      </SelectContent>
    </Select>
  )
  const trigger = container.querySelector("button")!
  expect(trigger.getAttribute("aria-labelledby")).toBe("country-name")
})

test("a field's label names a control whose root has an id over the control's own label", async () => {
  const container = await mount(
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
  )
  expect(
    container.querySelector("button")!.getAttribute("aria-labelledby")
  ).toBe("where")
  expect(
    container.querySelector("input")!.getAttribute("aria-labelledby")
  ).toBe("town")
})

test("a custom control's own aria-labelledby still beats the field's label", async () => {
  function Custom(props: { id?: string; "aria-labelledby"?: string }) {
    const field = useFieldControl({ id: props.id })
    return <input {...(field ? field.props(props) : props)} />
  }
  const container = await mount(
    <Field>
      <FieldLabel id="where">Where</FieldLabel>
      <Custom id="country" aria-labelledby="mine" />
    </Field>
  )
  expect(
    container.querySelector("input")!.getAttribute("aria-labelledby")
  ).toBe("mine")
})
