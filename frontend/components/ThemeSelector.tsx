'use client'

import { useEffect, useState } from 'react'
import { Theme } from '@/types'

interface ThemeSelectorProps {
  selectedTheme: Theme | null
  onThemeSelect: (theme: Theme) => void
}

export default function ThemeSelector({ selectedTheme, onThemeSelect }: ThemeSelectorProps) {
  const [themes, setThemes] = useState<Theme[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchThemes()
  }, [])

  const fetchThemes = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/themes`)
      const data = await response.json()

      if (data.success) {
        setThemes(data.themes)
      }
    } catch (error) {
      console.error('Error fetching themes:', error)
    } finally {
      setLoading(false)
    }
  }

  const getGradientStyle = (theme: Theme) => {
    const { background } = theme
    if (background.type === 'gradient') {
      const colors = background.colors.join(', ')
      const direction = background.direction || 'to bottom'
      return {
        background: `linear-gradient(${direction}, ${colors})`
      }
    } else {
      return {
        background: background.colors[0]
      }
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Select Theme</h2>
        <p className="text-gray-500">Loading themes...</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4">Select Theme</h2>

      <div className="grid grid-cols-2 gap-4">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onThemeSelect(theme)}
            className={`relative rounded-lg overflow-hidden transition-all ${
              selectedTheme?.id === theme.id
                ? 'ring-4 ring-primary-500 scale-105'
                : 'hover:scale-102 hover:shadow-lg'
            }`}
          >
            <div
              className="h-32 w-full"
              style={getGradientStyle(theme)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
              <div className="p-3 text-left w-full">
                <h3 className="font-semibold text-white text-sm mb-1">
                  {theme.name}
                </h3>
                <p className="text-xs text-gray-200 line-clamp-2">
                  {theme.description}
                </p>
              </div>
            </div>
            {selectedTheme?.id === theme.id && (
              <div className="absolute top-2 right-2 bg-primary-500 text-white rounded-full p-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>

      {selectedTheme && (
        <div className="mt-4 p-4 bg-primary-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Selected:</span> {selectedTheme.name}
          </p>
        </div>
      )}
    </div>
  )
}
