// @vitest-environment jsdom
import { afterEach, expect, test } from "vitest"
import { createVirtualizer } from "../src/index"

let cleanups: (() => void)[] = []
afterEach(() => {
  cleanups.forEach((cleanup) => cleanup())
  cleanups = []
  document.body.innerHTML = ""
})

// A 200px scroller whose scroll position can be set, as jsdom has no layout.
function scroller(contentHeight: () => number) {
  const el = document.createElement("div")
  let top = 0
  Object.defineProperties(el, {
    clientHeight: { get: () => 200 },
    scrollHeight: { get: () => Math.max(200, contentHeight()) },
    scrollTop: {
      get: () => top,
      set: (value: number) => {
        top = Math.max(0, Math.min(value, contentHeight() - 200))
      },
    },
  })
  el.scrollTo = ((options: ScrollToOptions) => {
    el.scrollTop = options.top ?? top
  }) as typeof el.scrollTo
  document.body.append(el)
  return el
}

const heights = [100, 50, 50, 100, 30, 80]

test("each row goes in the lane that ends first", () => {
  const rows = createVirtualizer({
    count: () => heights.length,
    estimate: (index) => heights[index],
    lanes: 2,
    overscan: 10,
  })
  expect(
    rows.items().map(({ index, lane, start }) => [index, lane, start])
  ).toEqual([
    [0, 0, 0],
    [1, 1, 0],
    [2, 1, 50],
    [3, 0, 100],
    [4, 1, 100],
    [5, 1, 130],
  ])
  expect(rows.size()).toBe(210)
})

test("a list of lanes renders the rows of every lane in view", () => {
  const rows = createVirtualizer({
    count: () => 1000,
    estimate: (index) => (index % 3 === 0 ? 120 : 60),
    lanes: 3,
    overscan: 0,
  })
  const el = scroller(() => rows.size())
  cleanups.push(rows.connect(el))
  el.scrollTop = 4000
  el.dispatchEvent(new Event("scroll"))
  const items = rows.items()
  for (const item of items) {
    expect(item.start + item.size).toBeGreaterThan(4000 - 120)
    expect(item.start).toBeLessThan(4200)
  }
  for (let lane = 0; lane < 3; lane++) {
    const shown = items.filter((item) => item.lane === lane)
    expect(shown[0].start).toBeLessThanOrEqual(4000)
    expect(shown.at(-1)!.start + shown.at(-1)!.size).toBeGreaterThanOrEqual(
      4200
    )
  }
})

test("a row measured in a list of lanes lays the rows after it out again", () => {
  const rows = createVirtualizer({
    count: () => heights.length,
    estimate: (index) => heights[index],
    lanes: 2,
    overscan: 10,
  })
  const row = document.createElement("div")
  row.getBoundingClientRect = () => ({ height: 20, width: 100 }) as DOMRect
  cleanups.push(rows.measure(0, row))
  expect(rows.items().map(({ lane }) => lane)).toEqual([0, 1, 0, 1, 0, 0])
  expect(rows.size()).toBe(180)
})

test("a new number of lanes lays the list out again", () => {
  let lanes = 2
  const rows = createVirtualizer({
    count: () => heights.length,
    estimate: (index) => heights[index],
    get lanes() {
      return lanes
    },
    overscan: 10,
  })
  expect(rows.size()).toBe(210)
  lanes = 1
  rows.refresh()
  expect(rows.size()).toBe(410)
  expect(rows.items().some((item) => "lane" in item)).toBe(false)
})
