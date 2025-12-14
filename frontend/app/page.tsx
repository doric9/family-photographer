'use client'

import { useState } from 'react'
import PhotoUploader from '@/components/PhotoUploader'
import ThemeSelector from '@/components/ThemeSelector'
import CompositePreview from '@/components/CompositePreview'
import { Photo, Theme } from '@/types'

export default function Home() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null)
  const [compositeImage, setCompositeImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [aiProvider, setAiProvider] = useState<string>('mock')

  const handlePhotosUploaded = (uploadedPhotos: Photo[]) => {
    setPhotos(prev => [...prev, ...uploadedPhotos])
  }

  const handleRemovePhoto = (photoId: string) => {
    setPhotos(prev => prev.filter(p => p.id !== photoId))
  }

  const handleThemeSelect = (theme: Theme) => {
    setSelectedTheme(theme)
  }

  const handleCreateComposite = async () => {
    if (photos.length === 0) {
      alert('Please upload at least one photo')
      return
    }

    if (!selectedTheme) {
      alert('Please select a theme')
      return
    }

    setIsProcessing(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/composite/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          photos: photos.map(p => ({ path: p.path, filename: p.filename })),
          themeId: selectedTheme.id,
          options: {
            width: 1920,
            height: 1280
          }
        }),
      })

      const data = await response.json()

      if (data.success) {
        setCompositeImage(`${process.env.NEXT_PUBLIC_API_URL}${data.image.path}`)
        setAiProvider(data.image.provider || 'mock')
      } else {
        alert(`Error: ${data.error}`)
      }
    } catch (error) {
      console.error('Error creating composite:', error)
      alert('Failed to create composite image')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleReset = () => {
    setPhotos([])
    setSelectedTheme(null)
    setCompositeImage(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h1 className="text-5xl font-bold text-gray-800">
              Family Photographer
            </h1>
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
              AI-Powered
            </span>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
            Create professional family photos from individual pictures using AI image generation
          </p>
          <div className="text-sm text-gray-500">
            Using: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{aiProvider}</span> provider
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Column: Upload and Theme Selection */}
          <div className="space-y-6">
            <PhotoUploader
              photos={photos}
              onPhotosUploaded={handlePhotosUploaded}
              onRemovePhoto={handleRemovePhoto}
            />

            <ThemeSelector
              selectedTheme={selectedTheme}
              onThemeSelect={handleThemeSelect}
            />
          </div>

          {/* Right Column: Preview */}
          <div>
            <CompositePreview
              compositeImage={compositeImage}
              isProcessing={isProcessing}
              onCreateComposite={handleCreateComposite}
              onReset={handleReset}
              canCreate={photos.length > 0 && selectedTheme !== null}
            />
          </div>
        </div>

        {/* Instructions and AI Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">How it works</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Upload individual photos of your family members</li>
              <li>Choose a professional theme or background</li>
              <li>AI generates a realistic family photo with natural poses</li>
              <li>Download and share your beautiful family portrait!</li>
            </ol>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">AI Models Supported</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-purple-500">●</span>
                <strong>FLUX Dev/Schnell</strong> - State-of-the-art image generation
              </li>
              <li className="flex items-center gap-2">
                <span className="text-pink-500">●</span>
                <strong>DALL-E 3</strong> - OpenAI&apos;s advanced model
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">●</span>
                <strong>Stable Diffusion XL</strong> - Open-source alternative
              </li>
              <li className="text-sm text-gray-600 mt-3">
                Configure your preferred provider in the backend .env file
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
