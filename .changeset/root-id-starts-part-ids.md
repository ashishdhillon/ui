---
"@ui-sdk/react": minor
"@ui-sdk/vue": minor
"@ui-sdk/svelte": minor
"@ui-sdk/solid": minor
"@ui-sdk/angular": minor
---

An `id` on Select, Combobox, Listbox or a root made with `createParts` starts the ids its parts generate, so `<Select id="country">` gives its France option `country-option-fr`. In Angular, a static `id` on any root directive's element does. Web components already worked this way.
