import User from '../models/User.js'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import { AppError } from '../middleware/errorMiddleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(0, 0, 0, 0)
  return d
}

export const getAnalytics = asyncHandler(async (req, res) => {
  const now = new Date()
  const thirtyDaysAgo = daysAgo(30)
  const sixtyDaysAgo = daysAgo(60)

  const [
    totalUsers,
    newUsers30,
    newUsersPrev30,
    totalProducts,
    lowStockCount,
    paidOrders,
    revenueAgg,
    revenuePrevAgg,
    orders30,
    ordersPrev30,
    pendingOrders,
    statusBreakdown,
    revenueByDay,
    recentOrders,
    topProducts,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
    User.countDocuments({
      createdAt: { $gte: sixtyDaysAgo, $lt: thirtyDaysAgo },
    }),
    Product.countDocuments(),
    Product.countDocuments({ stock: { $lte: 5 } }),
    Order.countDocuments({ isPaid: true }),
    Order.aggregate([
      { $match: { isPaid: true, paidAt: { $gte: thirtyDaysAgo } } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]),
    Order.aggregate([
      {
        $match: {
          isPaid: true,
          paidAt: { $gte: sixtyDaysAgo, $lt: thirtyDaysAgo },
        },
      },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]),
    Order.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
    Order.countDocuments({
      createdAt: { $gte: sixtyDaysAgo, $lt: thirtyDaysAgo },
    }),
    Order.countDocuments({ status: 'pending', isPaid: false }),
    Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Order.aggregate([
      {
        $match: {
          isPaid: true,
          paidAt: { $gte: daysAgo(30) },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$paidAt' },
          },
          revenue: { $sum: '$totalPrice' },
          orders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
    Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(6)
      .lean(),
    Order.aggregate([
      { $match: { isPaid: true } },
      { $unwind: '$orderItems' },
      {
        $group: {
          _id: '$orderItems.product',
          name: { $first: '$orderItems.name' },
          sold: { $sum: '$orderItems.quantity' },
          revenue: {
            $sum: {
              $multiply: ['$orderItems.price', '$orderItems.quantity'],
            },
          },
        },
      },
      { $sort: { sold: -1 } },
      { $limit: 5 },
    ]),
  ])

  const revenue30 = revenueAgg[0]?.total || 0
  const revenuePrev30 = revenuePrevAgg[0]?.total || 0
  const totalRevenueResult = await Order.aggregate([
    { $match: { isPaid: true } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } },
  ])
  const totalRevenue = totalRevenueResult[0]?.total || 0

  const pctChange = (current, previous) => {
    if (!previous) return current > 0 ? 100 : 0
    return Math.round(((current - previous) / previous) * 100)
  }

  const chartMap = new Map(
    revenueByDay.map((d) => [d._id, { date: d._id, revenue: d.revenue, orders: d.orders }])
  )
  const revenueChart = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    revenueChart.push(
      chartMap.get(key) || { date: key, revenue: 0, orders: 0 }
    )
  }

  res.status(200).json({
    success: true,
    analytics: {
      kpis: {
        totalRevenue,
        revenue30,
        revenueChange: pctChange(revenue30, revenuePrev30),
        totalOrders: paidOrders,
        orders30,
        ordersChange: pctChange(orders30, ordersPrev30),
        totalUsers,
        newUsers30,
        usersChange: pctChange(newUsers30, newUsersPrev30),
        totalProducts,
        lowStockCount,
        pendingOrders,
      },
      revenueChart,
      orderStatus: statusBreakdown.map((s) => ({
        status: s._id,
        count: s.count,
      })),
      recentOrders,
      topProducts,
    },
  })
})

export const getUsers = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1)
  const limit = Math.min(50, parseInt(req.query.limit, 10) || 20)
  const search = req.query.search?.trim()

  const filter = {}
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ]
  }

  const skip = (page - 1) * limit
  const [users, total] = await Promise.all([
    User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    User.countDocuments(filter),
  ])

  res.status(200).json({
    success: true,
    users,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  })
})

export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body
  if (!['user', 'admin'].includes(role)) {
    throw new AppError('Invalid role', 400)
  }

  const user = await User.findById(req.params.id).select('-password')
  if (!user) throw new AppError('User not found', 404)

  if (user._id.toString() === req.user._id.toString() && role !== 'admin') {
    throw new AppError('You cannot demote your own admin account', 400)
  }

  user.role = role
  await user.save()

  res.status(200).json({
    success: true,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
  })
})
