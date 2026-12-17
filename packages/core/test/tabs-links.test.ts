// @vitest-environment jsdom
// A tab rendered as a link stays a link: it has no button `type`, which on
// an `<a>` names the linked resource's media type.
import { expect, test } from "vitest"
import { tabs } from "../src/components/tabs/tabs"
import { withSource } from "../src/foundation/kernel/details"
import { attrs, bind } from "../src/foundation/kernel/part"

test("a tab rendered as a link drops the button type once it binds, and a button keeps it", () => {
  const instance = tabs({ id: "links", defaultValue: "a" })
  const link = document.body.appendChild(
    Object.assign(document.createElement("a"), { href: "#a" })
  )
  const button = document.body.appendChild(document.createElement("button"))
  const linkTab = instance.part("tab", { value: "a" })
  const buttonTab = instance.part("tab", { value: "b" })
  expect(attrs(linkTab).type).toBe("button")
  const unbindLink = bind(linkTab, link)
  const unbindButton = bind(buttonTab, button)
  expect(attrs(linkTab)).toMatchObject({ role: "tab", type: undefined })
  expect(attrs(buttonTab)).toMatchObject({ role: "tab", type: "button" })
  unbindLink?.()
  unbindButton?.()
  link.remove()
  button.remove()
})

test("an agent's change to a link tab follows the link, as an arrow key does", () => {
  const instance = tabs({ id: "follow", defaultValue: "a" })
  const links = ["a", "b"].map((value) =>
    document.body.appendChild(
      Object.assign(document.createElement("a"), { href: `#${value}` })
    )
  )
  const offs = links.map((link, index) =>
    bind(instance.part("tab", { value: ["a", "b"][index] }), link)
  )
  let clicks = 0
  links[1].addEventListener("click", () => clicks++)
  expect(withSource("agent", () => instance.api.select("b"))).toBe(true)
  expect(clicks).toBe(1)
  expect(instance.api.getValue()).toBe("b")
  offs.forEach((off) => off?.())
  links.forEach((link) => link.remove())
})

test("an agent's change follows a link tab when no tab is selected yet", () => {
  const instance = tabs({ id: "follow-none", value: null })
  const link = document.body.appendChild(
    Object.assign(document.createElement("a"), { href: "#b" })
  )
  const off = bind(instance.part("tab", { value: "b" }), link)
  let clicks = 0
  link.addEventListener("click", () => clicks++)
  expect(withSource("agent", () => instance.api.select("b"))).toBe(true)
  expect(clicks).toBe(1)
  off?.()
  link.remove()
})
