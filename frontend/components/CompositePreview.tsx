'use client'

interface CompositePreviewProps {
  compositeImage: string | null
  isProcessing: boolean
  onCreateComposite: () => void
  onReset: () => void
  canCreate: boolean
}

export default function CompositePreview({
  compositeImage,
  isProcessing,
  onCreateComposite,
  onReset,
  canCreate
}: CompositePreviewProps) {
  const handleDownload = () => {
    if (!compositeImage) return

    const link = document.createElement('a')
    link.href = compositeImage
    link.download = `family-photo-${Date.now()}.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
      <h2 className="text-2xl font-semibold mb-4">Preview</h2>

      <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
        {isProcessing ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-gray-600 font-semibold">Generating with AI...</p>
            <p className="text-sm text-gray-500 mt-2">This may take 10-30 seconds</p>
          </div>
        ) : compositeImage ? (
          <img
            src={compositeImage}
            alt="Composite family photo"
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center text-gray-400">
            <svg
              className="mx-auto h-16 w-16 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p>Your family photo will appear here</p>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {!compositeImage ? (
          <button
            onClick={onCreateComposite}
            disabled={!canCreate || isProcessing}
            className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
              canCreate && !isProcessing
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {!isProcessing && (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            )}
            {isProcessing ? 'Generating with AI...' : 'Generate Family Photo'}
          </button>
        ) : (
          <>
            <button
              onClick={handleDownload}
              className="w-full bg-green-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download Photo
            </button>

            <button
              onClick={onReset}
              className="w-full bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Create Another
            </button>
          </>
        )}
      </div>

      {!canCreate && !compositeImage && (
        <p className="text-sm text-gray-500 text-center mt-4">
          Upload photos and select a theme to get started
        </p>
      )}
    </div>
  )
}
