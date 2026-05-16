import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  toggleWishlistLocal,
  selectIsInWishlist,
  fetchWishlist,
} from '@/redux/slices/wishlistSlice'
import { selectIsAuthenticated } from '@/redux/slices/authSlice'
import { wishlistService } from '@/services/wishlistService'
import { normalizeProduct } from '@/utils/productConstants'

export function useWishlist(productId) {
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const inWishlist = useSelector(selectIsInWishlist(productId))

  const toggle = useCallback(
    async (product) => {
      const normalized = normalizeProduct(product)
      const id = normalized.id

      const wasInList = inWishlist
      dispatch(toggleWishlistLocal(normalized))

      if (isAuthenticated) {
        try {
          if (wasInList) await wishlistService.remove(id)
          else await wishlistService.add(id)
        } catch {
          dispatch(toggleWishlistLocal(normalized))
        }
      }
    },
    [dispatch, isAuthenticated, inWishlist]
  )

  return { inWishlist, toggle }
}

