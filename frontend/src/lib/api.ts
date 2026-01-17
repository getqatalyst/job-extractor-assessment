/**
 * API Client Helpers
 *
 * Basic fetch wrappers for the backend API.
 * Feel free to modify or extend as needed.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

/**
 * Fetch the list of sample job URLs
 */
export async function getJobUrls(): Promise<string[]> {
  const response = await fetch(API_BASE + '/api/urls')
  const data = await response.json()
  return data.urls
}

/**
 * Extract job data from a URL
 */
export async function extractJob(url: string): Promise<any> {
  const response = await fetch(API_BASE + '/api/extract', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: url }),
  })
  const data = await response.json()
  return data
}

/**
 * Get all previously extracted jobs
 */
export async function getExtractedJobs(): Promise<any> {
  const response = await fetch(API_BASE + '/api/extracted')
  const data = await response.json()
  return data.jobs
}

/**
 * Clear all extracted jobs
 */
export async function clearExtractedJobs(): Promise<any> {
  const response = await fetch(API_BASE + '/api/extracted', {
    method: 'DELETE',
  })
  const data = await response.json()
  return data
}
