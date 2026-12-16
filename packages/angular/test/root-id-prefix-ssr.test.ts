// @vitest-environment node
import { Component } from "@angular/core"
import { expect, test } from "vitest"
import { Listbox, ListboxItem } from "../src/listbox"
import { Tabs, TabsList, TabsTab } from "../src/tabs"
import { render } from "./render"

@Component({
  selector: "test-root",
  imports: [Listbox, ListboxItem, Tabs, TabsList, TabsTab],
  template: `
    <div uiListbox id="fruit" aria-label="Fruit">
      <div uiListboxItem value="apple">Apple</div>
    </div>
    <div uiTabs id="settings" defaultValue="a">
      <div uiTabsList aria-label="Settings">
        <button uiTabsTab value="a">A</button>
      </div>
    </div>
  `,
})
class Roots {}

test("a root's static id starts its parts' ids on the server", async () => {
  const html = await render(Roots)
  expect(html).toContain('id="fruit-option-apple"')
  expect(html).toContain('id="settings-tab-a"')
})
