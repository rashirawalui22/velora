import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  selectAuthInitializing,
  selectIsAuthenticated,
} from '@/redux/slices/authSlice'

export function GuestRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const initializing = useSelector(selectAuthInitializing)

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-auth">
        <span className="h-px w-12 animate-pulse bg-accent" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}
