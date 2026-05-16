import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAdmin } from '@/redux/slices/authSlice'
import { ProtectedRoute } from './ProtectedRoute'

export function AdminRoute({ children }) {
  const isAdmin = useSelector(selectIsAdmin)

  return (
    <ProtectedRoute>
      {isAdmin ? children : <Navigate to="/" replace />}
    </ProtectedRoute>
  )
}
