/**
 * LLM Extraction Module
 *
 * This module handles LLM interaction for job extraction.
 * It's a working starting point. Feel free to improve it if you see opportunities.
 */

import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

/**
 * Fetches content from a URL
 */
export async function fetchPageContent(url: string): Promise<string> {
  const response = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch: HTTP ${response.status}`)
  }

  return response.text()
}

/**
 * Extracts job data from HTML content using Claude
 */
export async function extractWithLLM(
  content: string
): Promise<Record<string, unknown>> {
  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 2000,
    messages: [
      {
        role: 'user',
        content: `Extract structured data from this job posting. Be conservative - only extract what is explicitly stated.

Return ONLY a valid JSON object. Include any fields you think are relevant for a job seeker evaluating this opportunity.

Common fields to consider (but use your judgment):
- Job title
- Company name
- Location information
- Compensation details
- Required experience/skills
- Job type (full-time, contract, etc.)
- Any other relevant details

Job Content:
${content.slice(0, 12000)}`,
      },
    ],
  })

  const firstBlock = message.content[0]
  if (firstBlock.type !== 'text') {
    throw new Error('Unexpected response type from Claude')
  }

  // Strip markdown code blocks if present
  let jsonText = firstBlock.text.trim()
  if (jsonText.startsWith('```json')) {
    jsonText = jsonText.replace(/^```json\s*/, '').replace(/\s*```$/, '')
  } else if (jsonText.startsWith('```')) {
    jsonText = jsonText.replace(/^```\s*/, '').replace(/\s*```$/, '')
  }

  return JSON.parse(jsonText)
}
