import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from '@/redux/store'
import { logout } from '@/redux/slices/authSlice'
import { registerUnauthorizedCallback } from '@/services/api'
import { AuthInit } from '@/components/auth/AuthInit'
import App from './App.jsx'
import './index.css'

registerUnauthorizedCallback(() => {
  store.dispatch(logout())
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AuthInit>
        <App />
      </AuthInit>
    </Provider>
  </StrictMode>
)
