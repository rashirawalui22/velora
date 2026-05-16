import crypto from 'crypto'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import { AppError } from '../middleware/errorMiddleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { getRazorpayInstance, isRazorpayConfigured } from '../config/razorpay.js'
import { calculateOrderPricing } from '../utils/orderPricing.js'

async function buildOrderItems(orderItemsInput) {
  if (!orderItemsInput?.length) {
    throw new AppError('No order items', 400)
  }

  const orderItems = []

  for (const item of orderItemsInput) {
    const product = await Product.findById(item.product || item.id)
    if (!product) {
      throw new AppError(`Product not found: ${item.product || item.id}`, 404)
    }
    if (product.stock < item.quantity) {
      throw new AppError(`Insufficient stock for ${product.name}`, 400)
    }

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0] || '',
      price: product.price,
      quantity: item.quantity,
    })
  }

  return orderItems
}

export const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress } = req.body

  if (!shippingAddress?.fullName || !shippingAddress?.address) {
    throw new AppError('Please provide a complete shipping address', 400)
  }

  const items = await buildOrderItems(orderItems)
  const pricing = calculateOrderPricing(items)

  const order = await Order.create({
    user: req.user._id,
    orderItems: items,
    shippingAddress,
    ...pricing,
    deliveryTimeline: [
      {
        status: 'pending',
        message: 'Order placed — awaiting payment',
      },
    ],
  })

  let razorpayOrder = null

  if (isRazorpayConfigured()) {
    const razorpay = getRazorpayInstance()
    razorpayOrder = await razorpay.orders.create({
      amount: Math.round(pricing.totalPrice * 100),
      currency: 'INR',
      receipt: order._id.toString(),
      notes: {
        orderNumber: order.orderNumber,
        userId: req.user._id.toString(),
      },
    })

    order.paymentResult = {
      razorpay_order_id: razorpayOrder.id,
    }
    await order.save()
  }

  res.status(201).json({
    success: true,
    order,
    razorpay: razorpayOrder
      ? {
          orderId: razorpayOrder.id,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          keyId: process.env.RAZORPAY_KEY_ID,
        }
      : null,
    demoMode: !isRazorpayConfigured(),
  })
})

export const verifyPayment = asyncHandler(async (req, res) => {
  const {
    orderId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body

  const order = await Order.findById(orderId)

  if (!order) {
    throw new AppError('Order not found', 404)
  }

  if (order.user.toString() !== req.user._id.toString()) {
    throw new AppError('Not authorized', 403)
  }

  if (order.isPaid) {
    return res.status(200).json({ success: true, order })
  }

  if (isRazorpayConfigured()) {
    const sign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    if (sign !== razorpay_signature) {
      throw new AppError('Invalid payment signature', 400)
    }
  }

  for (const item of order.orderItems) {
    const product = await Product.findById(item.product)
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity)
      await product.save()
    }
  }

  order.isPaid = true
  order.paidAt = Date.now()
  order.status = 'processing'
  order.paymentResult = {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature: razorpay_signature || 'demo',
  }
  order.deliveryTimeline.push({
    status: 'processing',
    message: 'Payment confirmed — preparing your order',
  })
  await order.save()

  res.status(200).json({
    success: true,
    order,
  })
})

export const demoPayOrder = asyncHandler(async (req, res) => {
  if (process.env.NODE_ENV === 'production' && isRazorpayConfigured()) {
    throw new AppError('Demo payment not available', 400)
  }

  const order = await Order.findById(req.params.id)

  if (!order) throw new AppError('Order not found', 404)
  if (order.user.toString() !== req.user._id.toString()) {
    throw new AppError('Not authorized', 403)
  }
  if (order.isPaid) {
    return res.status(200).json({ success: true, order })
  }

  for (const item of order.orderItems) {
    const product = await Product.findById(item.product)
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity)
      await product.save()
    }
  }

  order.isPaid = true
  order.paidAt = Date.now()
  order.status = 'processing'
  order.paymentResult = {
    razorpay_order_id: 'demo',
    razorpay_payment_id: `demo_${Date.now()}`,
    razorpay_signature: 'demo',
  }
  order.deliveryTimeline.push({
    status: 'processing',
    message: 'Payment confirmed (demo) — preparing your order',
  })
  await order.save()

  res.status(200).json({ success: true, order })
})

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .lean()

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  })
})

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)

  if (!order) {
    throw new AppError('Order not found', 404)
  }

  const isOwner = order.user.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'

  if (!isOwner && !isAdmin) {
    throw new AppError('Not authorized', 403)
  }

  res.status(200).json({
    success: true,
    order,
  })
})

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .lean()

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  })
})

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const validStatuses = ['processing', 'shipped', 'delivered', 'cancelled']

  if (!validStatuses.includes(status)) {
    throw new AppError('Invalid status', 400)
  }

  const order = await Order.findById(req.params.id)
  if (!order) throw new AppError('Order not found', 404)

  order.status = status

  const messages = {
    processing: 'Your order is being prepared',
    shipped: 'Your order has been dispatched',
    delivered: 'Your order has been delivered',
    cancelled: 'Your order was cancelled',
  }

  order.deliveryTimeline.push({
    status,
    message: messages[status],
  })

  if (status === 'delivered') {
    order.deliveredAt = Date.now()
  }

  await order.save()

  res.status(200).json({ success: true, order })
})
