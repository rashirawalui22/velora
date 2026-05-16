import OpenAI from 'openai'
import Product from '../models/Product.js'
import { AppError } from '../middleware/errorMiddleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { buildSystemPrompt } from '../utils/aiPrompt.js'
import { generateMockResponse } from '../utils/mockAiResponse.js'

async function getProductCatalog() {
  return Product.find({ stock: { $gt: 0 } })
    .select('name price category stock images brand')
    .limit(40)
    .lean()
}

async function enrichProducts(productIds) {
  if (!productIds?.length) return []
  const products = await Product.find({ _id: { $in: productIds } })
    .select('name price images category brand slug')
    .lean()
  return products
}

function parseAiJson(content) {
  try {
    return JSON.parse(content)
  } catch {
    const match = content.match(/\{[\s\S]*\}/)
    if (match) return JSON.parse(match[0])
    throw new Error('Invalid AI response format')
  }
}

export const chat = asyncHandler(async (req, res) => {
  const { messages } = req.body

  if (!messages?.length) {
    throw new AppError('Messages are required', 400)
  }

  const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')
  if (!lastUserMessage?.content?.trim()) {
    throw new AppError('Message content is required', 400)
  }

  const productCatalog = await getProductCatalog()
  let parsed

  if (process.env.OPENAI_API_KEY) {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

    const apiMessages = [
      { role: 'system', content: buildSystemPrompt(productCatalog) },
      ...messages.slice(-12).map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
    ]

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: apiMessages,
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 1200,
    })

    const raw = completion.choices[0]?.message?.content
    if (!raw) throw new AppError('No response from AI', 500)
    parsed = parseAiJson(raw)
  } else {
    parsed = await generateMockResponse(lastUserMessage.content, productCatalog)
  }

  const recommendedProducts = await enrichProducts(parsed.productIds)

  res.status(200).json({
    success: true,
    reply: {
      role: 'assistant',
      content: parsed.message,
      suggestions: parsed.suggestions || [],
      budget: parsed.budget || null,
      tools: parsed.tools || [],
      steps: parsed.steps || [],
      products: recommendedProducts,
    },
    demoMode: !process.env.OPENAI_API_KEY,
  })
})

export const getSuggestions = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    suggestions: [
      {
        id: 'kitchen',
        label: 'Kitchen renewal',
        prompt:
          'I want to renovate my kitchen with calm, light oak tones. Budget around $8,000.',
      },
      {
        id: 'bathroom',
        label: 'Bathroom refresh',
        prompt:
          'Help me plan a small bathroom update — new fixtures and paint. Budget $3,500.',
      },
      {
        id: 'shelving',
        label: 'Custom shelving',
        prompt:
          'I need to build floor-to-ceiling shelving in my study. What tools and materials?',
      },
      {
        id: 'outdoor',
        label: 'Outdoor living',
        prompt:
          'Create an outdoor patio setup with seating and ambient lighting. Budget $5,000.',
      },
    ],
  })
})
