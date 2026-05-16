import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { wishlistService } from '@/services/wishlistService'
import { normalizeProduct } from '@/utils/productConstants'
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '@/utils/storage'

function loadLocalWishlist() {
  try {
    const raw = getStorageItem(STORAGE_KEYS.wishlist)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveLocalWishlist(ids) {
  setStorageItem(STORAGE_KEYS.wishlist, JSON.stringify(ids))
}

export const fetchWishlist = createAsyncThunk(
  'wishlist/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const data = await wishlistService.getWishlist()
      return data.wishlist.map(normalizeProduct)
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load wishlist')
    }
  }
)

export const syncWishlistToServer = createAsyncThunk(
  'wishlist/sync',
  async (productIds, { rejectWithValue }) => {
    try {
      const data = await wishlistService.sync(productIds)
      return data.wishlist.map(normalizeProduct)
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Sync failed')
    }
  }
)

const initialState = {
  items: [],
  ids: loadLocalWishlist(),
  loading: false,
  error: null,
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlistLocal: (state, action) => {
      const product = normalizeProduct(action.payload)
      const id = product.id
      const index = state.ids.indexOf(id)

      if (index >= 0) {
        state.ids.splice(index, 1)
        state.items = state.items.filter((i) => i.id !== id)
      } else {
        state.ids.push(id)
        if (!state.items.find((i) => i.id === id)) {
          state.items.push(product)
        }
      }
      saveLocalWishlist(state.ids)
    },
    setWishlistItems: (state, action) => {
      state.items = action.payload.map(normalizeProduct)
      state.ids = state.items.map((i) => i.id)
      saveLocalWishlist(state.ids)
    },
    clearWishlist: (state) => {
      state.items = []
      state.ids = []
      saveLocalWishlist([])
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
        state.ids = action.payload.map((p) => p.id)
        saveLocalWishlist(state.ids)
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(syncWishlistToServer.fulfilled, (state, action) => {
        state.items = action.payload
        state.ids = action.payload.map((p) => p.id)
        saveLocalWishlist(state.ids)
      })
  },
})

export const { toggleWishlistLocal, setWishlistItems, clearWishlist } =
  wishlistSlice.actions

export const selectWishlistIds = (state) => state.wishlist.ids
export const selectWishlistItems = (state) => state.wishlist.items
export const selectWishlistCount = (state) => state.wishlist.ids.length
export const selectIsInWishlist = (id) => (state) =>
  id ? state.wishlist.ids.includes(id) : false

export default wishlistSlice.reducer
