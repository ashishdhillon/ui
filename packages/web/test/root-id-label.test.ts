// @vitest-environment jsdom
import { beforeAll, expect, test } from "vitest"
import { defineFieldElements } from "../src/field"
import { defineInputElements } from "../src/input"
import { defineTabsElements } from "../src/tabs"

const wait = () => new Promise((resolve) => setTimeout(resolve, 50))

beforeAll(() => {
  defineTabsElements()
  defineFieldElements()
  defineInputElements()
})

const tabs = (id: string, panel: string) => `
  <ui-tabs id="${id}" default-value="a">
    <ui-tabs-list aria-label="Views">
      <ui-tabs-tab value="a"><button>A</button></ui-tabs-tab>
    </ui-tabs-list>
    <ui-tabs-panel value="a" ${panel}>Panel</ui-tabs-panel>
  </ui-tabs>`

test("an author's aria-label beats the tab label a root's id made", async () => {
  document.body.innerHTML = tabs("email", `aria-label="Inbox"`)
  await wait()
  const panel = document.querySelector("ui-tabs-panel")!
  expect(panel.getAttribute("aria-labelledby")).toBeNull()
  expect(panel.getAttribute("aria-label")).toBe("Inbox")
})

test("an author's own reference under a root's id stays beside an aria-label", async () => {
  document.body.innerHTML = `${tabs("email", `aria-labelledby="email-hint" aria-label="Fallback"`)}<span id="email-hint">Hint</span>`
  await wait()
  const panel = document.querySelector("ui-tabs-panel")!
  expect(panel.getAttribute("aria-labelledby")).toBe("email-hint")
})

test("a field's control keeps the author's reference under the field's id", async () => {
  document.body.innerHTML = `
    ${tabs("settings", "")}
    <ui-field id="email">
      <ui-field-label>Email</ui-field-label>
      <ui-input><input aria-labelledby="email-hint" /></ui-input>
    </ui-field>
    <ui-field>
      <ui-field-label>Name</ui-field-label>
      <ui-input><input aria-labelledby="settings-help" /></ui-input>
    </ui-field>
    <span id="email-hint">Hint</span>
    <span id="settings-help">Help</span>`
  await wait()
  const [email, name] = document.querySelectorAll("input")
  expect(email.getAttribute("aria-labelledby")).toBe("email-hint")
  expect(name.getAttribute("aria-labelledby")).toBe("settings-help")
})

test("the tab label a root's id made comes back once the author's aria-label goes", async () => {
  document.body.innerHTML = `
    <ui-tabs id="email" default-value="a">
      <ui-tabs-list aria-label="Views">
        <ui-tabs-tab value="a"><button>A</button></ui-tabs-tab>
        <ui-tabs-tab value="b"><button>B</button></ui-tabs-tab>
      </ui-tabs-list>
      <ui-tabs-panel value="a" aria-label="Inbox">Panel</ui-tabs-panel>
    </ui-tabs>`
  await wait()
  const panel = document.querySelector("ui-tabs-panel")!
  expect(panel.getAttribute("aria-labelledby")).toBeNull()
  panel.removeAttribute("aria-label")
  document.querySelectorAll("ui-tabs-tab")[1].setAttribute("disabled", "")
  await wait()
  expect(panel.getAttribute("aria-labelledby")).toBe("email-tab-a")
})
