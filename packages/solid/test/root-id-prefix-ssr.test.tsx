import { renderToString } from "@solidjs/web"
import { expect, test } from "vitest"
import { Listbox, ListboxItem } from "../src/listbox"
import { Tabs, TabsList, TabsTab } from "../src/tabs"

test("a root's id starts its parts' ids on the server", () => {
  const html = renderToString(() => (
    <>
      <Listbox id="fruit" aria-label="Fruit">
        <ListboxItem value="apple">Apple</ListboxItem>
      </Listbox>
      <Tabs id="settings" defaultValue="a">
        <TabsList aria-label="Settings">
          <TabsTab value="a">A</TabsTab>
        </TabsList>
      </Tabs>
    </>
  ))
  expect(html).toContain('id="fruit-option-apple"')
  expect(html).toContain('id="settings-tab-a"')
})
