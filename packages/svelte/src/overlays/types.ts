/**
 * Props for the toast regions the overlay host renders: the region's props and attributes, like `class`.
 * @stable
 */
type OverlayHostToastProps = {
  side?: "top" | "bottom" | undefined
  align?: "start" | "center" | "end" | undefined
  max?: number | undefined
  expanded?: boolean | undefined
  shortcut?: string | null | undefined
  [attribute: string]: unknown
}

export { type OverlayHostToastProps }
