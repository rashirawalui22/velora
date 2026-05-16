import { createSlice } from '@reduxjs/toolkit'
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '@/utils/storage'

function loadCart() {
  try {
    const raw = getStorageItem(STORAGE_KEYS.cart)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveCart(items) {
  setStorageItem(STORAGE_KEYS.cart, JSON.stringify(items))
}

const initialState = {
  items: loadCart(),
  isOpen: false,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload.id)
      if (existing) {
        existing.quantity += action.payload.quantity || 1
        if (action.payload.stock) {
          existing.stock = action.payload.stock
        }
      } else {
        state.items.push({
          ...action.payload,
          quantity: action.payload.quantity || 1,
        })
      }
      saveCart(state.items)
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload)
      saveCart(state.items)
    },
    updateQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload.id)
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity)
        if (action.payload.max) {
          item.quantity = Math.min(item.quantity, action.payload.max)
        }
      }
      saveCart(state.items)
    },
    clearCart: (state) => {
      state.items = []
      saveCart([])
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart } =
  cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

export const SHIPPING_FREE_THRESHOLD = 200
export const SHIPPING_FLAT_RATE = 15
export const TAX_RATE = 0.08

export const selectCartShipping = (state) => {
  const subtotal = selectCartSubtotal(state)
  return subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : SHIPPING_FLAT_RATE
}

export const selectCartTax = (state) => {
  const subtotal = selectCartSubtotal(state)
  return Math.round(subtotal * TAX_RATE * 100) / 100
}

export const selectCartTotal = (state) => {
  const subtotal = selectCartSubtotal(state)
  const shipping = selectCartShipping(state)
  const tax = selectCartTax(state)
  return Math.round((subtotal + shipping + tax) * 100) / 100
}

export default cartSlice.reducer
