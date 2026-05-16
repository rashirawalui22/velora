import User from '../models/User.js'
import { AppError } from '../middleware/errorMiddleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { sendTokenResponse } from '../utils/generateToken.js'

function validateEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email)
}

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name?.trim() || !email?.trim() || !password) {
    throw new AppError('Please provide name, email, and password', 400)
  }

  if (!validateEmail(email)) {
    throw new AppError('Please provide a valid email address', 400)
  }

  if (password.length < 8) {
    throw new AppError('Password must be at least 8 characters', 400)
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() })
  if (existingUser) {
    throw new AppError('An account with this email already exists', 400)
  }

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
  })

  sendTokenResponse(user, 201, res)
})

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email?.trim() || !password) {
    throw new AppError('Please provide email and password', 400)
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
    '+password'
  )

  if (!user || !(await user.matchPassword(password))) {
    throw new AppError('Invalid email or password', 401)
  }

  sendTokenResponse(user, 200, res)
})

export const logoutUser = asyncHandler(async (req, res) => {
  res
    .cookie('token', 'none', {
      expires: new Date(Date.now() + 1000),
      httpOnly: true,
    })
    .status(200)
    .json({
      success: true,
      message: 'Logged out successfully',
    })
})

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      avatar: req.user.avatar,
      role: req.user.role,
      createdAt: req.user.createdAt,
    },
  })
})

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, avatar } = req.body
  const updates = {}

  if (name?.trim()) updates.name = name.trim()
  if (avatar !== undefined) updates.avatar = avatar

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  })

  res.status(200).json({
    success: true,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      role: user.role,
      createdAt: user.createdAt,
    },
  })
})
