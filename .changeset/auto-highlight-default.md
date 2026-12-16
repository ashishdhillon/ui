---
"@ui-sdk/core": patch
"@ui-sdk/web": patch
---

Combobox and Autocomplete highlight the first match while typing by default, so Enter chooses it, as Command, Trigger Menu and a searchable Select already do. Breaking: set `autoHighlight` to `false` to keep the old behavior, where Enter keeps the typed text until an arrow key highlights a match, like in a search field.
