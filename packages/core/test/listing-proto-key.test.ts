import { expect, test } from "vitest"
import { select } from "../src/components/select/select"

const proto = { value: "__proto__", label: "Proto" }

test("a selected item keyed __proto__ keeps its own entry in the listing", () => {
  const { api } = select({ id: "s" })
  const listing = api.internal.listbox.listing(undefined, ["__proto__"])
  expect(Object.hasOwn(listing, "__proto__")).toBe(true)
  expect(listing["__proto__"]).toBe("s")
})

test("a data item keyed __proto__ keeps its own entry in the listing", () => {
  const { api } = select({
    id: "s",
    items: [proto, { value: "apple", label: "Apple" }],
  })
  const listing = api.internal.listbox.listing(() => "s")
  expect(Object.hasOwn(listing, "__proto__")).toBe(true)
  expect(listing["__proto__"]).toContain("s")
  expect(listing.apple).toContain("s")
})
