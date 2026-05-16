import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { AppError } from './errorMiddleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const protect = asyncHandler(async (req, res, next) => {
  let token

  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]
  } else if (req.cookies?.token) {
    token = req.cookies.token
  }

  if (!token) {
    throw new AppError('Not authorized — please sign in', 401)
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET)
  const user = await User.findById(decoded.id)

  if (!user) {
    throw new AppError('User no longer exists', 401)
  }

  req.user = user
  next()
})

export const authorize = (...roles) =>
  asyncHandler(async (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new AppError(
        `Role "${req.user.role}" is not authorized for this action`,
        403
      )
    }
    next()
  })
