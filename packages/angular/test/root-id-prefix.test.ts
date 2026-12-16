// @vitest-environment jsdom
import { Component } from "@angular/core"
import { expect, test } from "vitest"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "../src/combobox"
import { Listbox, ListboxItem } from "../src/listbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
} from "../src/select"
import { Tabs, TabsList, TabsTab } from "../src/tabs"
import { mount } from "./mount"

@Component({
  selector: "test-root",
  imports: [
    Combobox,
    ComboboxContent,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
    Listbox,
    ListboxItem,
    Select,
    SelectContent,
    SelectItem,
    SelectList,
    SelectTrigger,
    Tabs,
    TabsList,
    TabsTab,
  ],
  template: `
    <div uiListbox id="fruit" aria-label="Fruit">
      <div uiListboxItem value="apple">Apple</div>
    </div>
    <ng-container uiSelect id="country" defaultOpen>
      <button uiSelectTrigger aria-label="Country"></button>
      <div *uiSelectContent>
        <div uiSelectList>
          <div uiSelectItem value="fr">France</div>
        </div>
      </div>
    </ng-container>
    <ng-container uiCombobox id="city" defaultOpen>
      <input uiComboboxInput aria-label="City" />
      <div *uiComboboxContent>
        <div uiComboboxList>
          <div uiComboboxItem value="paris">Paris</div>
        </div>
      </div>
    </ng-container>
    <div uiTabs id="settings" defaultValue="a">
      <div uiTabsList aria-label="Settings">
        <button uiTabsTab value="a">A</button>
      </div>
    </div>
  `,
})
class Roots {}

test("a root's id starts its parts' ids", async () => {
  const { host } = await mount(Roots)
  await new Promise((resolve) => setTimeout(resolve, 10))
  expect(host.querySelector('[role="listbox"]')?.id).toBe("fruit")
  expect(
    [...document.querySelectorAll('[role="option"]')].map((el) => el.id)
  ).toEqual(["fruit-option-apple", "country-option-fr", "city-option-paris"])
  expect(host.querySelector('[role="tab"]')?.id).toBe("settings-tab-a")
  expect(document.querySelectorAll("#settings")).toHaveLength(1)
})
