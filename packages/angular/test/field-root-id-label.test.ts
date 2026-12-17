// @vitest-environment jsdom
import { Component, signal } from "@angular/core"
import { expect, test } from "vitest"
import { Field, FieldLabel } from "../src/field"
import { Input } from "../src/input"
import { mount } from "./mount"

@Component({
  selector: "test-root",
  imports: [Field, FieldLabel, Input],
  template: `
    <div uiField id="email">
      <label uiFieldLabel>Email</label>
      <input uiInput [attr.aria-label]="name()" />
    </div>
  `,
})
class BoundName {
  name = signal("Work email")
}

test("a bound aria-label beats the field label a field's id made", async () => {
  const { host, settle } = await mount(BoundName)
  await settle()
  const input = host.querySelector("input")!
  expect(input.getAttribute("aria-label")).toBe("Work email")
  expect(input.getAttribute("aria-labelledby")).toBeNull()
})
