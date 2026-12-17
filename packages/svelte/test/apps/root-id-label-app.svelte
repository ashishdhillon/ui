<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectLabel,
    SelectTrigger,
  } from "../../src/select"

  let { labelId }: { labelId?: string } = $props()
</script>

<Select id="country">
  <SelectLabel id={labelId}>Country</SelectLabel>
  <SelectTrigger aria-label="Pick where you live" />
  <SelectContent>
    <SelectItem value="fr">France</SelectItem>
  </SelectContent>
</Select>
