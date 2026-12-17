// @vitest-environment jsdom
// Presses in one tick on a controlled multiple listbox build on what the last
// one asked for, while getValue still reports the rendered value.
import { expect, test, vi } from "vitest"
import { listbox } from "../src/components/listbox/listbox-root"

test("a controlled multiple listbox keeps two items toggled in one tick", () => {
  const onValueChange = vi.fn()
  const instance = listbox({
    id: "l",
    items: [
      { value: "basil", label: "Basil" },
      { value: "onion", label: "Onion" },
    ],
    multiple: true,
    value: [],
    onValueChange,
  })
  instance.api.internal.press("onion")
  instance.api.internal.press("basil")
  instance.api.internal.press("onion")
  expect(onValueChange.mock.calls.map(([value]) => value)).toEqual([
    ["onion"],
    ["onion", "basil"],
    ["basil"],
  ])
  expect(instance.api.getValue()).toEqual([])
})
