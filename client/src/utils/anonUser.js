export function getAnonUserId() {
  const storageKey = 'easyprompt_user_id'
  let id = localStorage.getItem(storageKey)
  if (!id) {
    id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `anon-${Date.now()}-${Math.random().toString(36).slice(2)}`
    localStorage.setItem(storageKey, id)
  }
  return id
}
