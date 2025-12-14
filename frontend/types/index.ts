export interface Photo {
  id: string
  filename: string
  originalName: string
  path: string
  size: number
  mimetype: string
}

export interface Theme {
  id: string
  name: string
  description: string
  background: {
    type: 'gradient' | 'color'
    colors: string[]
    direction?: string
    overlay?: string
  }
  lighting: string
  positioning: string
  decorations?: string[]
}

export interface CompositeOptions {
  width?: number
  height?: number
  quality?: number
}

export interface CompositeResponse {
  success: boolean
  message?: string
  image?: {
    filename: string
    path: string
    theme: string
  }
  error?: string
}
