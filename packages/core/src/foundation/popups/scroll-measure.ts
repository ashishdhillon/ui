// The page's scroller as a scroll lock reads it. Apart from `modal.ts`, so a
// dialog measuring it as it opens doesn't bundle the lock.
const early = new WeakMap<Document, ReturnType<typeof measureScroller>>()

/**
 * Measures the document's scroller for a scroll lock later in the same task.
 * A dialog calls it as it starts to open, before the framework renders it.
 * Layout is still clean then, so the read is free. Read after the dialog was
 * inserted and the page made inert, it makes the browser lay out the whole
 * page in the middle of the task, on top of the layout the next frame does.
 */
function measureScrollerEarly(doc: Document) {
  if (early.has(doc)) {
    return
  }
  early.set(doc, measureScroller(doc))
  setTimeout(() => early.delete(doc))
}

function measureScroller(doc: Document) {
  const view = doc.defaultView ?? window
  const root = doc.documentElement
  const scroller = documentScroller(doc, view)
  const viewport =
    scroller === root || view.getComputedStyle(root).overflowY === "visible"
  const computed = view.getComputedStyle(scroller)
  return {
    scroller,
    viewport,
    gutter: viewport
      ? view.innerWidth - root.clientWidth
      : gutterWidth(scroller, computed),
    padding: parseFloat(computed.paddingRight) || 0,
  }
}

// The root scrolls most pages. A body with its own overflow, under a root
// that clips, scrolls the rest. Under a root visible both ways, the viewport
// takes the body's overflow, unless containment on either keeps it there.
function documentScroller(doc: Document, view: Window) {
  const { body, documentElement: root } = doc
  if (!body) {
    return root
  }
  const bodyStyle = view.getComputedStyle(body)
  const rootStyle = view.getComputedStyle(root)
  const own = bodyStyle.overflowY
  if (rootStyle.overflowY === "visible") {
    const takes =
      own !== "visible" &&
      rootStyle.overflowX === "visible" &&
      !contained(bodyStyle) &&
      !contained(rootStyle)
    return takes ? body : root
  }
  return /auto|scroll/.test(own) ? body : root
}

const contained = (style: CSSStyleDeclaration) =>
  (!!style.contain && style.contain !== "none") ||
  (!!style.contentVisibility && style.contentVisibility !== "visible")

// The room a classic scrollbar takes beside the scroller's content. Overlay
// scrollbars take none.
function gutterWidth(scroller: HTMLElement, computed: CSSStyleDeclaration) {
  const borders =
    (parseFloat(computed.borderLeftWidth) || 0) +
    (parseFloat(computed.borderRightWidth) || 0)
  return scroller.offsetWidth - scroller.clientWidth - borders
}

const measuredScroller = (doc: Document) =>
  early.get(doc) ?? measureScroller(doc)

export { measuredScroller, measureScrollerEarly }
