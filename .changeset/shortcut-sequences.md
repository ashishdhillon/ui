---
"@ui-sdk/core": minor
---

Shortcuts can be sequences, keys pressed one after another like `"g then i"`, each within a second of the one before. A shortcut on the first key, like `"g"`, waits until the sequence can't follow. `formatShortcut` shows the steps with a space between, `ariaKeyshortcuts` leaves sequences out, and a part whose `shortcut` is only a sequence has no `aria-keyshortcuts`.
