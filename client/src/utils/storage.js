export const STORAGE_KEYS = {
  token: 'velora_token',
  cart: 'velora_cart',
  wishlist: 'velora_wishlist',
  studioChat: 'velora_studio_chat',
}

const LEGACY_KEYS = {
  [STORAGE_KEYS.token]: 'velora_token',
  [STORAGE_KEYS.cart]: 'velora_cart',
  [STORAGE_KEYS.wishlist]: 'velora_wishlist',
  [STORAGE_KEYS.studioChat]: 'velora_studio_chat',
}

export function getStorageItem(key) {
  const value = localStorage.getItem(key)
  if (value !== null) return value

  const legacyKey = LEGACY_KEYS[key]
  if (!legacyKey) return null

  const legacy = localStorage.getItem(legacyKey)
  if (legacy !== null) {
    localStorage.setItem(key, legacy)
    localStorage.removeItem(legacyKey)
  }
  return legacy
}

export function setStorageItem(key, value) {
  localStorage.setItem(key, value)
  const legacyKey = LEGACY_KEYS[key]
  if (legacyKey) localStorage.removeItem(legacyKey)
}

export function removeStorageItem(key) {
  localStorage.removeItem(key)
  const legacyKey = LEGACY_KEYS[key]
  if (legacyKey) localStorage.removeItem(legacyKey)
}
