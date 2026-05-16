import jwt from 'jsonwebtoken'

export function generateToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  })
}

export function sendTokenResponse(user, statusCode, res) {
  const token = generateToken(user._id)

  const cookieExpireDays = parseInt(process.env.JWT_COOKIE_EXPIRE, 10) || 7

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: cookieExpireDays * 24 * 60 * 60 * 1000,
  }

  const userPayload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    role: user.role,
    createdAt: user.createdAt,
  }

  res
    .status(statusCode)
    .cookie('token', token, options)
    .json({
      success: true,
      token,
      user: userPayload,
    })
}
