'use client'

import { useState } from 'react'
import axios from 'axios'

export default function Home() {
  const [appId, setAppId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')

  const handleDownload = async () => {
    if (!appId.trim()) {
      setMessage('Please enter a valid App ID')
      setMessageType('error')
      return
    }

    setIsLoading(true)
    setMessage('')
    setMessageType('')

    try {
      // Check if manifest exists and get download URL
      const response = await axios.post('/api/download', 
        { appId },
        { 
          timeout: 10000 // Quick check only
        }
      )
      
      if (response.status === 200 && response.data.success) {
        // Direct download from GitHub
        const link = document.createElement('a')
        link.href = response.data.downloadUrl
        link.download = response.data.filename
        link.target = '_blank'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        setMessage(`Successfully initiated download of ${response.data.filename}`)
        setMessageType('success')
      }
    } catch (error: any) {
      console.error('Download error details:', error)
      console.error('Error response:', error.response)
      console.error('Error status:', error.response?.status)
      console.error('Error data:', error.response?.data)
      
      if (error.response?.status === 404) {
        setMessage('AppID Not Found')
        setMessageType('error')
      } else if (error.response?.status === 408) {
        setMessage('Download timeout. Please try again.')
        setMessageType('error')
      } else if (error.response?.status === 500) {
        setMessage('Server error. Please try again later.')
        setMessageType('error')
      } else if (error.code === 'ECONNABORTED') {
        setMessage('Request timeout. Please try again.')
        setMessageType('error')
      } else {
        setMessage(`Error: ${error.response?.data?.error || error.message || 'Unknown error occurred'}`)
        setMessageType('error')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleDownload()
    }
  }

  return (
    <div className="min-h-screen steam-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-steam-accent rounded-full mb-4 overflow-hidden">
            <img 
              src="https://play-lh.googleusercontent.com/52_DMY5417awaEgJf3_9mWgEuO2t1JfkGab8kM-LD6l5u6cGm_1-GsoQ_IyWFHdbkA" 
              alt="Steam Logo" 
              className="w-10 h-10 object-contain"
              onError={(e) => {
                // Fallback to SVG if image fails to load
                e.currentTarget.style.display = 'none';
                const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                if (nextElement) {
                  nextElement.style.display = 'block';
                }
              }}
            />
            <svg className="w-10 h-10 text-white hidden" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.029 4.524 4.524s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.624 0 11.979-5.354 11.979-11.979C23.958 5.354 18.603.001 11.979.001zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.456-.397.959-1.497 1.411-2.455 1.011z"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Steam Manifest Downloader</h1>
          <p className="text-gray-300">Download Steam game manifests from ManifestHub</p>
        </div>

        {/* Main Card */}
        <div className="glass-effect rounded-2xl p-8 shadow-2xl">
          <div className="space-y-6">
            {/* Input Section */}
            <div>
              <label htmlFor="appId" className="block text-sm font-medium text-gray-200 mb-2">
                Steam App ID
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="appId"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter Steam App ID (e.g., 730)"
                  className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-steam-accent focus:border-transparent transition-all duration-200"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={async () => {
                    if (appId.trim()) {
                      // Clear the input if it has content
                      setAppId('')
                    } else {
                      // Paste from clipboard if input is empty
                      try {
                        const text = await navigator.clipboard.readText()
                        setAppId(text.trim())
                      } catch (err) {
                        console.error('Failed to read clipboard:', err)
                      }
                    }
                  }}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white transition-colors duration-200"
                  disabled={isLoading}
                >
                  {appId.trim() ? (
                    // Clear icon when input has content
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    // Paste icon when input is empty
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              disabled={isLoading || !appId.trim()}
              className="w-full download-button text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Download Manifest</span>
                </>
              )}
            </button>

            {/* Message Display */}
            {message && (
              <div className={`p-4 rounded-lg ${
                messageType === 'success' 
                  ? 'bg-green-500/20 border border-green-500/30 text-green-200' 
                  : 'bg-red-500/20 border border-red-500/30 text-red-200'
              }`}>
                <div className="flex items-center space-x-2">
                  {messageType === 'success' ? (
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span className="text-sm">{message}</span>
                </div>
              </div>
            )}

            {/* Info Section */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <h3 className="text-sm font-medium text-gray-200 mb-2">How to use:</h3>
              <ul className="text-xs text-gray-300 space-y-1">
                <li>• Enter the Steam App ID (found in Steam store URL)</li>
                <li>• Click "Download Manifest" to get the game manifest</li>
                <li>• The manifest will be downloaded as a ZIP file</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-sm">
            Powered by{' '}
            <a 
              href="https://github.com/SteamAutoCracks/ManifestHub" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-steam-accent hover:text-white transition-colors duration-200"
            >
              ManifestHub
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
