import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '@/services/authService'
import {
  STORAGE_KEYS,
  getStorageItem,
  setStorageItem,
  removeStorageItem,
} from '@/utils/storage'

const tokenFromStorage = getStorageItem(STORAGE_KEYS.token)

export const registerUser = createAsyncThunk(
  'auth/register',
  async (credentials, { rejectWithValue }) => {
    try {
      return await authService.register(credentials)
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Registration failed'
      )
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      return await authService.login(credentials)
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed')
    }
  }
)

export const logoutUser = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    await authService.logout()
    return null
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Logout failed')
  }
})

export const loadUser = createAsyncThunk(
  'auth/loadUser',
  async (_, { rejectWithValue }) => {
    try {
      return await authService.getMe()
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Session expired'
      )
    }
  }
)

const initialState = {
  user: null,
  token: tokenFromStorage,
  isAuthenticated: false,
  initializing: Boolean(tokenFromStorage),
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setCredentials: (state, action) => {
      const { user, token } = action.payload
      state.user = user
      state.token = token
      state.isAuthenticated = true
      state.error = null
      if (token) setStorageItem(STORAGE_KEYS.token, token)
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.loading = false
      state.error = null
      removeStorageItem(STORAGE_KEYS.token)
    },
  },
  extraReducers: (builder) => {
    const setPending = (state) => {
      state.loading = true
      state.error = null
    }
    const setRejected = (state, action) => {
      state.loading = false
      state.error = action.payload
    }

    builder
      .addCase(registerUser.pending, setPending)
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        setStorageItem(STORAGE_KEYS.token, action.payload.token)
      })
      .addCase(registerUser.rejected, setRejected)

      .addCase(loginUser.pending, setPending)
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        setStorageItem(STORAGE_KEYS.token, action.payload.token)
      })
      .addCase(loginUser.rejected, setRejected)

      .addCase(logoutUser.pending, (state) => {
        state.loading = true
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.loading = false
        removeStorageItem(STORAGE_KEYS.token)
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.loading = false
        removeStorageItem(STORAGE_KEYS.token)
      })

      .addCase(loadUser.pending, (state) => {
        state.initializing = true
      })
      .addCase(loadUser.fulfilled, (state, action) => {
        state.initializing = false
        state.user = action.payload.user
        state.isAuthenticated = true
      })
      .addCase(loadUser.rejected, (state) => {
        state.initializing = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
        removeStorageItem(STORAGE_KEYS.token)
      })
  },
})

export const { clearError, setCredentials, logout } = authSlice.actions

export const selectAuth = (state) => state.auth
export const selectUser = (state) => state.auth.user
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin'
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectAuthInitializing = (state) => state.auth.initializing

export default authSlice.reducer
