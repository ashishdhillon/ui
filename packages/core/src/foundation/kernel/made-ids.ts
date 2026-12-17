// Instance ids an author gave, like `country`, counted per live instance.
const given = new Map<string, number>()

// The ids ui-sdk makes start with `ui-sdk-` or with an author's instance id
// and a dash, so an author's own `country` on the root never reads as made.
function isMadeId(id: string) {
  if (id.startsWith("ui-sdk-")) {
    return true
  }
  if (given.size === 0) {
    return false
  }
  for (let dash = id.indexOf("-"); dash > 0; dash = id.indexOf("-", dash + 1)) {
    if (given.has(id.slice(0, dash))) {
      return true
    }
  }
  return false
}

// Remembers an author's instance id while its instance lives.
function claimId(id: string) {
  if (id.startsWith("ui-sdk-")) {
    return
  }
  given.set(id, (given.get(id) ?? 0) + 1)
  return () => {
    const count = given.get(id)! - 1
    if (count === 0) {
      given.delete(id)
    } else {
      given.set(id, count)
    }
  }
}

export { claimId, isMadeId }
