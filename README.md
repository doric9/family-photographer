# Family Photographer 📸

AI-powered web app that creates professional family photo composites from individual photos. Perfect for creating beautiful family portraits when getting everyone together is challenging!

## Features

- 📸 **Multi-Photo Upload**: Drag and drop or select multiple individual photos
- 🎨 **8 Professional Themes**: Choose from carefully designed backgrounds
- 🖼️ **Smart Compositing**: Automatic positioning and scaling of people
- 💾 **High-Quality Export**: Download 1920x1280 professional-grade images
- 🚀 **Fast Processing**: Real-time preview and quick generation
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Available Themes

1. **Classic Studio - White**: Timeless professional white background
2. **Studio Portrait - Gray**: Elegant gray backdrop with soft lighting
3. **Cozy Living Room**: Warm home setting
4. **Garden Paradise**: Beautiful outdoor natural setting
5. **Beach Sunset**: Golden hour tropical vibes
6. **Holiday Festive**: Perfect for holiday cards
7. **Autumn Colors**: Warm fall foliage backdrop
8. **Spring Blooms**: Fresh spring floral setting

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Node.js, Express
- **Image Processing**: Sharp, Canvas API, Background Removal AI

## Getting Started

### Installation

```bash
npm run install:all
```

### Development

```bash
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## How It Works

1. **Upload**: Select or drag individual photos of family members
2. **Choose Theme**: Pick from 8 professional backgrounds
3. **Generate**: Click "Create Family Photo" to composite the images
4. **Download**: Save your beautiful family portrait in high quality

## API Endpoints

### Backend API (Port 3001)

- `POST /api/upload` - Upload multiple photos
- `GET /api/themes` - Get all available themes
- `POST /api/composite/create` - Create final composite image
- `POST /api/composite/preview` - Generate preview (base64)
- `DELETE /api/upload/:filename` - Delete uploaded file

## Development Roadmap

### Current Features ✅
- Photo upload and management
- Theme selection
- Image compositing
- Download functionality

### Future Enhancements 🚀
- AI background removal integration
- Advanced person positioning algorithms
- Custom background upload
- Photo editing tools (brightness, contrast)
- Batch processing
- User accounts and saved projects
- Social media sharing

## Architecture

```
┌─────────────┐         ┌─────────────┐
│   Next.js   │ ←────→  │   Express   │
│  Frontend   │  REST   │   Backend   │
│  (Port 3000)│  API    │  (Port 3001)│
└─────────────┘         └─────────────┘
                              │
                              ▼
                        ┌──────────┐
                        │  Sharp   │
                        │  Image   │
                        │Processing│
                        └──────────┘
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

---

Made with ❤️ using Next.js, Express, and Sharp
