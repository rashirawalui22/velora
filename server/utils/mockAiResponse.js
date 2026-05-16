function detectProjectType(message) {
  const m = message.toLowerCase()
  if (m.includes('kitchen')) return 'kitchen'
  if (m.includes('bath')) return 'bathroom'
  if (m.includes('paint') || m.includes('wall')) return 'paint'
  if (m.includes('outdoor') || m.includes('patio') || m.includes('garden')) return 'outdoor'
  if (m.includes('light')) return 'lighting'
  return 'general'
}

function extractBudget(message) {
  const match = message.match(/\$?\s*([\d,]+)\s*k?/i)
  if (!match) return 5000
  let num = parseInt(match[1].replace(/,/g, ''), 10)
  if (message.toLowerCase().includes('k') && num < 1000) num *= 1000
  return num
}

export async function generateMockResponse(userMessage, productCatalog) {
  const type = detectProjectType(userMessage)
  const budget = extractBudget(userMessage)

  const categoryMap = {
    kitchen: ['power-tools', 'paint', 'lighting', 'hardware'],
    bathroom: ['plumbing', 'lighting', 'paint', 'materials'],
    paint: ['paint', 'materials', 'hardware'],
    outdoor: ['outdoor', 'power-tools', 'hardware'],
    lighting: ['lighting', 'electrical'],
    general: ['power-tools', 'hardware', 'materials'],
  }

  const categories = categoryMap[type] || categoryMap.general
  const matched = productCatalog
    .filter((p) => categories.includes(p.category))
    .slice(0, 4)

  const productIds = matched.map((p) => p._id.toString())
  const productsCost = matched.reduce((s, p) => s + p.price, 0)
  const laborBuffer = Math.round(budget * 0.15)
  const materialsExtra = Math.round(budget * 0.25)

  const responses = {
    kitchen: `A kitchen renewal is best approached in quiet phases — surfaces first, then fixtures, then light. With your budget of around $${budget.toLocaleString()}, I recommend beginning with cabinetry preparation and durable finishes before introducing new hardware.`,
    bathroom: `Bathroom work rewards patience. Start with plumbing assessments, then surfaces, then lighting. Your budget allows for quality fixtures and thoughtful finishes without compromising craft.`,
    paint: `Walls are the fastest transformation in any room. Proper preparation — cleaning, patching, priming — determines whether the finish reads as amateur or atelier-quality.`,
    outdoor: `Outdoor spaces ask for materials that age gracefully. Begin with structure and drainage, then surfaces, then ambient light for evening use.`,
    lighting: `Light shapes perception of every room. Layer ambient, task, and accent sources. Dimmer control transforms daily rhythm.`,
    general: `Every home project benefits from a phased plan: assess, prepare, execute, refine. I have outlined tools, materials, and pieces from our collection that align with your vision.`,
  }

  return {
    message: responses[type],
    suggestions: [
      'What should I do first this weekend?',
      'Can you simplify the tool list?',
      'Show me more affordable options',
    ],
    budget: {
      total: Math.min(budget, productsCost + laborBuffer + materialsExtra),
      currency: 'USD',
      breakdown: [
        { label: 'Curated materials', amount: Math.round(productsCost) },
        { label: 'Supplies & finishes', amount: materialsExtra },
        { label: 'Contingency', amount: laborBuffer },
      ],
    },
    tools: [
      { name: 'Measuring tape & level', purpose: 'Layout and alignment' },
      { name: 'Cordless drill', purpose: 'Fixtures and hardware' },
      { name: 'Painter\'s kit', purpose: 'Surface preparation' },
      { name: 'Safety glasses & gloves', purpose: 'Protection' },
    ],
    steps: [
      { title: 'Assess & measure', description: 'Document dimensions, utilities, and existing conditions.', phase: 'Week 1' },
      { title: 'Source materials', description: 'Order tools and finishes; allow delivery lead time.', phase: 'Week 1' },
      { title: 'Prepare surfaces', description: 'Clean, repair, and prime all working areas.', phase: 'Week 2' },
      { title: 'Execute core work', description: 'Install, paint, or build according to plan.', phase: 'Week 2–3' },
      { title: 'Detail & refine', description: 'Hardware, touch-ups, and final adjustments.', phase: 'Week 4' },
    ],
    productIds,
  }
}
