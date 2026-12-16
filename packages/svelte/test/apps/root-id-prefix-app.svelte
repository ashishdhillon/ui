<script lang="ts">
  import { collapsible } from "@ui-sdk/core/collapsible"
  import {
    Combobox,
    ComboboxContent,
    ComboboxInput,
    ComboboxItem,
  } from "../../src/combobox"
  import { Listbox, ListboxItem } from "../../src/listbox"
  import { createParts } from "../../src/primitive"
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "../../src/select"

  let { popups = false }: { popups?: boolean } = $props()

  const Details = createParts(collapsible, { root: "div", trigger: "button" })
</script>

<Listbox id="fruit" aria-label="Fruit">
  <ListboxItem value="apple">Apple</ListboxItem>
</Listbox>
<Details.Root id="details">
  <Details.Trigger>More</Details.Trigger>
</Details.Root>
{#if popups}
  <Select id="country" defaultOpen>
    <SelectTrigger aria-label="Country" />
    <SelectContent>
      <SelectItem value="fr">France</SelectItem>
    </SelectContent>
  </Select>
  <Combobox id="city" defaultOpen>
    <ComboboxInput aria-label="City" />
    <ComboboxContent>
      <ComboboxItem value="paris">Paris</ComboboxItem>
    </ComboboxContent>
  </Combobox>
{/if}
