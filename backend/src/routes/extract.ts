/**
 * Job Extraction Routes
 *
 * This is your starting point. The basic structure is here,
 * but you'll need to decide:
 *
 * - What data model to use
 * - How to handle different URL formats
 * - How to handle errors and edge cases
 * - What additional endpoints might be useful
 */

import { Router } from 'express'
import { fetchPageContent, extractWithLLM } from '../lib/llm'
import { SAMPLE_JOB_URLS } from '../sample-urls'

const router = Router()

// Store for extracted jobs (in-memory for now)
let extractedJobs: any[] = []

/**
 * GET /api/urls
 * Returns the list of sample job URLs to extract
 */
router.get('/urls', (req, res) => {
  const urls = SAMPLE_JOB_URLS
  console.log('Returning URLs:', urls.length)
  res.json({ urls: urls })
})

/**
 * POST /api/extract
 * Extracts job data from a URL
 */
router.post('/extract', async (req, res) => {
  const url = req.body.url

  if (!url) {
    return res.status(400).json({ success: false, error: 'URL is required' })
  }

  // Check if URL looks valid
  if (url.indexOf('http') !== 0) {
    return res.status(400).json({ success: false, error: 'Invalid URL format' })
  }

  try {
    console.log('Starting extraction for:', url)

    // Fetch the page content
    const content = await fetchPageContent(url)
    console.log('Fetched content length:', content.length)

    // Extract with LLM
    const extracted = await extractWithLLM(content)
    console.log('Extraction complete')

    // Store the result
    const result = {
      url: url,
      data: extracted,
      extractedAt: new Date().toISOString(),
    }
    extractedJobs.push(result)

    res.json({ success: true, data: extracted })
  } catch (error) {
    console.log('Error during extraction:', error)

    // Provide meaningful error messages
    let errorMessage = 'Extraction failed'
    if (error instanceof Error) {
      if (error.message.includes('authentication') || error.message.includes('apiKey')) {
        errorMessage = 'API key not configured. Check your .env file.'
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Could not fetch the page. The URL may be invalid or blocked.'
      } else if (error.message.includes('JSON')) {
        errorMessage = 'Failed to parse extraction results.'
      } else {
        errorMessage = error.message
      }
    }

    res.status(500).json({
      success: false,
      error: errorMessage,
    })
  }
})

/**
 * GET /api/extracted
 * Returns all extracted jobs so far
 */
router.get('/extracted', (req, res) => {
  res.json({ jobs: extractedJobs })
})

/**
 * DELETE /api/extracted
 * Clears all extracted jobs
 */
router.delete('/extracted', (req, res) => {
  extractedJobs = []
  res.json({ success: true })
})

export default router
