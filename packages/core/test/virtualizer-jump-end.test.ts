// @vitest-environment jsdom
import { afterEach, expect, test } from "vitest"
import { createVirtualizer } from "../src/index"

let cleanups: (() => void)[] = []
afterEach(() => {
  cleanups.forEach((cleanup) => cleanup())
  cleanups = []
  document.body.innerHTML = ""
})

// A 384px scroller whose scroll position can be set, as jsdom has no layout.
function setup(horizontal = false) {
  const rows = createVirtualizer({
    count: () => 2000,
    estimate: () => 32,
    horizontal,
  })
  const el = document.createElement("div")
  let at = 0
  const end = () => Math.max(0, rows.size() - 384)
  const [client, scrollSize, position] = horizontal
    ? ["clientWidth", "scrollWidth", "scrollLeft"]
    : ["clientHeight", "scrollHeight", "scrollTop"]
  Object.defineProperties(el, {
    [client]: { get: () => 384 },
    [scrollSize]: { get: () => Math.max(384, rows.size()) },
    [position]: {
      get: () => at,
      set: (value: number) => {
        at = Math.max(0, Math.min(value, end()))
      },
    },
  })
  el.scrollTo = ((options: ScrollToOptions) => {
    Object.assign(el, {
      [position]: (horizontal ? options.left : options.top) ?? at,
    })
  }) as typeof el.scrollTo
  document.body.append(el)
  cleanups.push(rows.connect(el))
  // Rows estimated at 32px that measure 95px, each measured as it renders.
  const rendered = new Set<number>()
  const render = () => {
    let next = rows.items().find(({ index }) => !rendered.has(index))
    while (next) {
      const row = document.createElement("div")
      row.getBoundingClientRect = () => ({ height: 95, width: 95 }) as DOMRect
      rendered.add(next.index)
      cleanups.push(rows.measure(next.index, row))
      next = rows.items().find(({ index }) => !rendered.has(index))
    }
  }
  render()
  const offset = () => at
  const edgeOf = (index: number) => {
    const item = rows.items().find((row) => row.index === index)!
    return { start: item.start - at, end: item.start + item.size - at }
  }
  return { rows, el, render, offset, edgeOf }
}

test("scrollToIndex reaches the last row when the rows measure bigger than their estimate", () => {
  const { rows, render, edgeOf } = setup()
  rows.scrollToIndex(1999)
  render()
  expect(rows.items().at(-1)!.index).toBe(1999)
  expect(edgeOf(1999).end).toBe(384)
})

test("scrollToIndex reaches the last row of a horizontal list", () => {
  const { rows, render, edgeOf } = setup(true)
  rows.scrollToIndex(1999)
  render()
  expect(edgeOf(1999).end).toBe(384)
})

test("scrollToIndex keeps its row at the end as the rows in view above it measure", () => {
  const { rows, render, edgeOf } = setup()
  rows.scrollToIndex(1000, { align: "end" })
  render()
  expect(edgeOf(1000).end).toBe(384)
})

test("scrollToIndex keeps its row centered as the rows around it measure", () => {
  const { rows, render, edgeOf } = setup()
  rows.scrollToIndex(1000, { align: "center" })
  render()
  const { start, end } = edgeOf(1000)
  expect((start + end) / 2).toBe(192)
})

test("a scroll after the jump stops following its row", () => {
  const { rows, el, render, offset } = setup()
  rows.scrollToIndex(1000, { align: "start" })
  render()
  const jumped = offset()
  el.scrollTop = jumped - 1000
  el.dispatchEvent(new Event("scroll"))
  render()
  // Rows measured above the fold still keep what's in view still, a few
  // rows' worth, but the scroller doesn't go back to the row.
  expect(offset()).toBeLessThan(jumped - 500)
})
