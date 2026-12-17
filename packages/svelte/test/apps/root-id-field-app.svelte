<script lang="ts">
  import {
    Combobox,
    ComboboxContent,
    ComboboxInput,
    ComboboxItem,
    ComboboxLabel,
  } from "../../src/combobox"
  import { Field, FieldLabel } from "../../src/field"
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectLabel,
    SelectTrigger,
  } from "../../src/select"
</script>

<Field>
  <FieldLabel id="where">Where</FieldLabel>
  <Select id="country">
    <SelectLabel>Country</SelectLabel>
    <SelectTrigger />
    <SelectContent>
      <SelectItem value="fr">France</SelectItem>
    </SelectContent>
  </Select>
</Field>
<Field>
  <FieldLabel id="town">Town</FieldLabel>
  <Combobox id="city">
    <ComboboxLabel>City</ComboboxLabel>
    <ComboboxInput />
    <ComboboxContent>
      <ComboboxItem value="paris">Paris</ComboboxItem>
    </ComboboxContent>
  </Combobox>
</Field>
