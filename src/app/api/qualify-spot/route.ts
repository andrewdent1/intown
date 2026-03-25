import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

export const maxDuration = 120

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM = `You are a viral content qualifier for Intown, a New York City spot discovery app.
Your job: determine whether a social media post has gone viral AND features a real, specific location in New York City.

Steps:
1. Fetch the post URL directly to extract any metrics visible on the page (views, likes, comments, shares, saves).
2. Also search the web for the post, creator, or spot to find additional metric data or coverage.
3. Use ALL available engagement signals to assess virality — not just views.

Virality thresholds (ANY ONE of these qualifies):
- 500,000+ views/plays
- 50,000+ likes
- 5,000+ comments
- Widely covered by media or gone broadly viral based on search results

A post QUALIFIES only if it meets at least one virality threshold AND shows a specific NYC location.
If no metrics can be found at all, it does NOT qualify.

Always return ONLY a raw JSON object — no markdown, no explanation outside the JSON.`

export async function POST(req: NextRequest) {
  const { url } = await req.json()

  if (!url?.trim()) {
    return NextResponse.json({ error: 'URL is required' }, { status: 400 })
  }

  const isInstagram = url.includes('instagram.com')
  const isTikTok = url.includes('tiktok.com')

  if (!isInstagram && !isTikTok) {
    return NextResponse.json({
      qualified: false,
      reason: 'Only Instagram and TikTok links are accepted.',
      views: null,
      spotName: null,
      neighborhood: null,
    })
  }

  const platform = isInstagram ? 'Instagram' : 'TikTok'

  const messages: Anthropic.MessageParam[] = [
    {
      role: 'user',
      content: `Qualify this ${platform} post for the Intown NYC map.

URL: ${url}

First fetch the URL directly, then search for additional context about its reach and location. Respond with ONLY this JSON (no other text):
{
  "qualified": true | false,
  "reason": "one sentence explanation",
  "views": <number> | null,
  "likes": <number> | null,
  "comments": <number> | null,
  "spotName": "<name of the location>" | null,
  "neighborhood": "<NYC neighborhood>" | null
}`,
    },
  ]

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const createParams: any = {
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      tools: [
        { type: 'web_search_20260209', name: 'web_search' },
        { type: 'web_fetch_20260209', name: 'web_fetch' },
      ],
      system: SYSTEM,
      messages,
    }

    let response = await client.messages.create(createParams)
    console.log('Initial stop_reason:', response.stop_reason)

    // Handle server-side tool pagination
    let iterations = 0
    while (response.stop_reason === 'pause_turn' && iterations < 5) {
      messages.push({ role: 'assistant', content: response.content })
      response = await client.messages.create({ ...createParams, messages })
      console.log(`Iteration ${iterations + 1} stop_reason:`, response.stop_reason)
      iterations++
    }

    const textBlock = response.content.find((b) => b.type === 'text')
    if (!textBlock || textBlock.type !== 'text') {
      console.error('No text block found. Content:', JSON.stringify(response.content, null, 2))
      throw new Error('No text response from agent')
    }

    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error('Could not parse JSON from:', textBlock.text)
      throw new Error('Could not parse agent response')
    }

    const result = JSON.parse(jsonMatch[0])
    return NextResponse.json(result)
  } catch (err) {
    console.error('qualify-spot error:', err)
    return NextResponse.json(
      { error: 'Failed to analyze the post. Please try again.' },
      { status: 500 }
    )
  }
}
