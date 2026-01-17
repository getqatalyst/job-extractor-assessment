'use client'

/**
 * Job Description Extractor - Main Page
 *
 * This is your canvas. Build the UI to:
 * - Display the sample job URLs
 * - Trigger extraction
 * - Show the extracted data
 *
 * You decide:
 * - How to present the data
 * - What interactions to support
 * - How to handle loading/error states
 */

import { useState, useEffect } from 'react'
import { getJobUrls, extractJob } from '@/lib/api'

export default function Home() {
  const [urls, setUrls] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<any[]>([])
  const [error, setError] = useState('')
  const [customUrl, setCustomUrl] = useState('')

  useEffect(() => {
    // Load URLs on mount
    getJobUrls().then((data) => {
      setUrls(data)
    })
  }, [])

  const handleExtract = async (url: string) => {
    setLoading(true)
    setError('')
    try {
      const result = await extractJob(url)
      if (result.success) {
        setResults([...results, { url: url, data: result.data }])
      } else {
        setError(result.error || 'Extraction failed')
      }
    } catch (e) {
      setError('Something went wrong')
    }
    setLoading(false)
  }

  const handleCustomExtract = () => {
    if (customUrl.trim()) {
      handleExtract(customUrl.trim())
      setCustomUrl('')
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Job Description Extractor
        </h1>
        <p className="text-gray-600 mb-8">
          Extract structured data from job postings
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
            {error}
          </div>
        )}

        {/* Custom URL Input */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Extract Custom URL</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="https://..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
            />
            <button
              onClick={handleCustomExtract}
              disabled={loading || !customUrl.trim()}
              className="px-4 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Extract'}
            </button>
          </div>
        </div>

        {/* URL List */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Sample URLs</h2>
          <div className="space-y-2">
            {urls.map((url, index) => (
              <div key={index} className="flex items-center gap-2">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline truncate flex-1"
                >
                  {url}
                </a>
                <button
                  onClick={() => handleExtract(url)}
                  disabled={loading}
                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Extract'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Extracted Data</h2>
            {results.map((result, index) => (
              <div key={index} className="mb-4 p-4 bg-gray-50 rounded">
                <div className="text-sm text-gray-500 mb-2">{result.url}</div>
                <pre className="text-xs overflow-x-auto">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
