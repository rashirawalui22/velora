import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadUser, selectAuth } from '@/redux/slices/authSlice'
import { APP_NAME_LOGO } from '@/utils/constants'
import { fetchWishlist, syncWishlistToServer } from '@/redux/slices/wishlistSlice'

export function AuthInit({ children }) {
  const dispatch = useDispatch()
  const { token, initializing, isAuthenticated } = useSelector(selectAuth)
  const localWishlistIds = useSelector((state) => state.wishlist.ids)

  useEffect(() => {
    if (token) {
      dispatch(loadUser())
    }
  }, [dispatch, token])

  useEffect(() => {
    if (isAuthenticated) {
      if (localWishlistIds.length > 0) {
        dispatch(syncWishlistToServer(localWishlistIds)).then(() => {
          dispatch(fetchWishlist())
        })
      } else {
        dispatch(fetchWishlist())
      }
    }
  }, [isAuthenticated, dispatch])

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-auth">
        <div className="flex flex-col items-center gap-4">
          <span className="font-sans text-2xl font-light lowercase tracking-[0.28em] text-auth-foreground">
            {APP_NAME_LOGO}
          </span>
          <span className="h-px w-12 animate-pulse bg-accent" />
        </div>
      </div>
    )
  }

  return children
}
