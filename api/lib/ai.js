/**
 * AI explanation generator — takes market data + news headlines and
 * produces human-readable explanations for each asset's movement.
 *
 * Uses OpenAI API (requires OPENAI_API_KEY env var).
 * Falls back to template-based explanations if no API key.
 *
 * IMPORTANT: All explanations use hedging language — never absolute claims.
 */

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions'

/**
 * System prompt that enforces hedging language and output structure.
 */
const SYSTEM_PROMPT = `You are a financial market analyst writing for a general audience.
Your job is to explain why an asset's price moved in the last 24 hours.

CRITICAL RULES:
- NEVER present explanations as absolute facts
- ALWAYS use hedging language like:
  - "Most likely driver"
  - "Markets appear to be reacting to"
  - "Key factors likely include"
  - "The move seems driven by"
  - "Analysts suggest"
  - "This appears to be related to"
- Keep explanations concise and clear
- Avoid financial jargon — explain like talking to a smart teenager
- Be specific about what happened, not vague

OUTPUT FORMAT (strict JSON):
{
  "shortWhy": "1-2 sentence explanation of the most likely reason (under 180 chars)",
  "whatItMeans": "1-2 sentences explaining what this means for regular people (under 200 chars)",
  "eli15": "1-2 sentences explaining it like the reader is 15 years old (under 200 chars)",
  "confidence": "high|medium|low",
  "confidenceReason": "Brief reason for confidence level (under 100 chars)"
}

CONFIDENCE GUIDELINES:
- "high": Clear catalyst (earnings, Fed decision, major news event), strong consensus among sources
- "medium": Probable catalyst but multiple factors at play, some ambiguity
- "low": No clear single driver, conflicting signals, or very small price move`

/**
 * Build the user prompt with market data + headlines.
 */
function buildUserPrompt(asset, priceData, headlines) {
  const direction = priceData.changePercent >= 0 ? 'UP' : 'DOWN'
  const absChange = Math.abs(priceData.changePercent).toFixed(2)

  let prompt = `Asset: ${asset.name} (${asset.symbol})
Category: ${asset.category}
Price: $${priceData.price}
Move: ${direction} ${absChange}% in the last 24 hours
`

  if (priceData.previousClose) {
    prompt += `Previous close: $${priceData.previousClose}\n`
  }

  if (headlines && headlines.length > 0) {
    prompt += `\nRecent headlines:\n`
    headlines.slice(0, 5).forEach((h, i) => {
      prompt += `${i + 1}. "${h.title}" (${h.source})\n`
    })
  } else {
    prompt += `\nNo recent headlines available. Base your explanation on general market conditions.\n`
  }

  prompt += `\nExplain why ${asset.name} moved ${direction} ${absChange}% today. Return ONLY valid JSON.`
  return prompt
}

/**
 * Call OpenAI to generate an explanation.
 */
async function generateWithOpenAI(asset, priceData, headlines) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'

  try {
    const res = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(asset, priceData, headlines) },
        ],
        temperature: 0.3,
        max_tokens: 500,
        response_format: { type: 'json_object' },
      }),
    })

    if (!res.ok) {
      const errBody = await res.text()
      throw new Error(`OpenAI HTTP ${res.status}: ${errBody.slice(0, 200)}`)
    }

    const data = await res.json()
    const content = data.choices?.[0]?.message?.content
    if (!content) throw new Error('Empty OpenAI response')

    const parsed = JSON.parse(content)

    // Validate required fields
    if (!parsed.shortWhy || !parsed.whatItMeans || !parsed.eli15) {
      throw new Error('Missing required fields in AI response')
    }

    // Normalize confidence
    const validConfidence = ['high', 'medium', 'low']
    parsed.confidence = validConfidence.includes(parsed.confidence)
      ? parsed.confidence
      : 'medium'

    return {
      ...parsed,
      source: 'ai',
      model,
    }
  } catch (err) {
    console.warn(`OpenAI generation failed for ${asset.id}:`, err.message)
    return null
  }
}

/**
 * Template-based fallback when no AI API key is configured.
 * Uses news headlines to construct a basic explanation.
 */
function generateFallback(asset, priceData, headlines) {
  const direction = priceData.changePercent >= 0 ? 'up' : 'down'
  const absChange = Math.abs(priceData.changePercent).toFixed(2)
  const verb = direction === 'up' ? 'gained' : 'declined'

  // Use the top headline if available
  const topHeadline = headlines?.[0]?.title || null

  const shortWhy = topHeadline
    ? `${asset.name} ${verb} ${absChange}%. Markets appear to be reacting to: "${topHeadline.slice(0, 80)}${topHeadline.length > 80 ? '...' : ''}"`
    : `${asset.name} ${verb} ${absChange}%. The move seems driven by broader ${asset.category} market trends and general sentiment shifts.`

  const whatItMeans = direction === 'up'
    ? `${asset.name} is trending higher. This could reflect growing investor confidence, though market conditions can change quickly.`
    : `${asset.name} is under pressure. This may signal caution among investors, but short-term moves don't always indicate a lasting trend.`

  const eli15 = direction === 'up'
    ? `${asset.name} went up ${absChange}% today. It looks like investors are feeling good about it, probably because of recent news.`
    : `${asset.name} dropped ${absChange}% today. Something seems to have spooked investors — they're selling more than buying right now.`

  // Confidence based on move size and headline availability
  let confidence = 'low'
  if (Math.abs(priceData.changePercent) > 3 && topHeadline) confidence = 'high'
  else if (topHeadline) confidence = 'medium'

  return {
    shortWhy,
    whatItMeans,
    eli15,
    confidence,
    confidenceReason: topHeadline
      ? 'Based on recent headlines and price action'
      : 'Limited news data available — lower certainty',
    source: 'template',
  }
}

/**
 * Main entry: generate an explanation for an asset's price move.
 * Tries OpenAI first, falls back to template-based.
 */
export async function generateExplanation(asset, priceData, headlines) {
  // Try AI first
  const aiResult = await generateWithOpenAI(asset, priceData, headlines)
  if (aiResult) return aiResult

  // Fallback to template
  return generateFallback(asset, priceData, headlines)
}

/**
 * Generate the daily ELI15 market summary.
 */
export async function generateDailySummary(allAssets) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    // Template fallback
    const upCount = allAssets.filter((a) => a.direction === 'up').length
    const downCount = allAssets.length - upCount
    const biggest = allAssets.reduce((max, a) =>
      Math.abs(a.changePercent || 0) > Math.abs(max.changePercent || 0) ? a : max
    , allAssets[0])

    return {
      summary: `Markets had a ${upCount > downCount ? 'mostly positive' : upCount === downCount ? 'mixed' : 'mostly negative'} day. ${biggest.name} had the biggest move at ${biggest.changePercent >= 0 ? '+' : ''}${biggest.changePercent?.toFixed(2)}%. Key factors likely include macro conditions, sector-specific news, and ongoing geopolitical developments.`,
      source: 'template',
    }
  }

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'

  try {
    const assetSummary = allAssets
      .map((a) => `${a.name} (${a.symbol}): ${a.changePercent >= 0 ? '+' : ''}${a.changePercent?.toFixed(2)}%`)
      .join('\n')

    const res = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content: `You write market summaries for teenagers. Keep it under 3 sentences.
Use hedging language — never present as absolute fact. Say things like "it looks like", "most likely because", "appears to be driven by".
Be conversational and fun, not robotic. Return ONLY a JSON object: { "summary": "your text here" }`,
          },
          {
            role: 'user',
            content: `Today's market moves:\n${assetSummary}\n\nWrite a 2-3 sentence "Explain Like I'm 15" summary of today's market.`,
          },
        ],
        temperature: 0.5,
        max_tokens: 200,
        response_format: { type: 'json_object' },
      }),
    })

    if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}`)
    const data = await res.json()
    const parsed = JSON.parse(data.choices[0].message.content)

    return { summary: parsed.summary, source: 'ai', model }
  } catch (err) {
    console.warn('Daily summary generation failed:', err.message)
    // Fall through to template
    const upCount = allAssets.filter((a) => a.direction === 'up').length
    return {
      summary: `Markets were ${upCount > allAssets.length / 2 ? 'mostly green' : 'mixed'} today. The biggest moves appear to be driven by a combination of macro trends and sector-specific catalysts.`,
      source: 'template',
    }
  }
}
