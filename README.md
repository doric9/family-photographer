# Family Photographer 📸

AI-powered web app that creates professional family photo composites from individual photos. Perfect for creating beautiful family portraits when getting everyone together is challenging!

## Features

- 🤖 **AI-Powered Generation**: Uses advanced AI models (FLUX, DALL-E 3, Stable Diffusion)
- 📸 **Multi-Photo Upload**: Drag and drop or select multiple individual photos
- 🎨 **8 Professional Themes**: Choose from carefully designed backgrounds
- ✨ **Realistic Composition**: AI generates natural-looking family portraits with proper poses
- 💾 **High-Quality Export**: Download 1920x1280 professional-grade images
- 🚀 **Multiple AI Providers**: Support for Replicate, OpenAI, Fal.ai, or mock mode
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

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express
- **AI Models**: FLUX Dev/Schnell, DALL-E 3, Stable Diffusion XL
- **AI Providers**: Replicate, OpenAI, Fal.ai
- **Image Processing**: Sharp

## Getting Started

### Quick Start (Mock Mode - No API Key Required)

```bash
# Install dependencies
npm run install:all

# Start development servers
npm run dev
```

The app will run in **mock mode** (simple compositing) without requiring any API keys.

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### Enable AI Generation

To use actual AI models, see **[AI Setup Guide](AI_SETUP.md)** for detailed instructions.

**Quick setup**:
1. Get an API key from [Replicate](https://replicate.com), [OpenAI](https://platform.openai.com), or [Fal.ai](https://fal.ai)
2. Add to `backend/.env`:
   ```bash
   AI_PROVIDER=replicate  # or openai, fal
   REPLICATE_API_TOKEN=your_token_here
   AI_MODEL=flux-dev
   ```
3. Restart the backend server

## How It Works

1. **Upload**: Select or drag individual photos of family members
2. **Choose Theme**: Pick from 8 professional backgrounds
3. **AI Analysis**: The system analyzes photos and builds an optimized prompt
4. **AI Generation**: Advanced AI model creates a realistic family portrait
5. **Download**: Save your beautiful family portrait in high quality

### AI Generation Process

```
Individual Photos → Theme Selection → AI Prompt → AI Model → Family Portrait
```

The AI understands context and generates realistic family photos with:
- Natural poses and positioning
- Proper lighting matching the theme
- Photorealistic quality
- Coherent composition

## AI Models Supported

| Model | Provider | Quality | Speed | Cost |
|-------|----------|---------|-------|------|
| **FLUX Dev** | Replicate | ⭐⭐⭐⭐⭐ | Slow | $$$ |
| **FLUX Schnell** | Replicate | ⭐⭐⭐⭐ | Fast | $ |
| **DALL-E 3** | OpenAI | ⭐⭐⭐⭐ | Medium | $$$ |
| **SDXL** | Replicate | ⭐⭐⭐ | Medium | $ |
| **Mock** | Built-in | ⭐ | Instant | Free |

See **[AI_SETUP.md](AI_SETUP.md)** for configuration details.

## API Endpoints

### Backend API (Port 3001)

- `POST /api/upload` - Upload multiple photos
- `GET /api/themes` - Get all available themes
- `POST /api/composite/create` - Generate AI family photo
- `POST /api/composite/preview` - Generate preview (base64)
- `DELETE /api/upload/:filename` - Delete uploaded file

## Development Roadmap

### Current Features ✅
- ✅ AI-powered photo generation (FLUX, DALL-E 3, SDXL)
- ✅ Multiple AI provider support
- ✅ Photo upload and management
- ✅ 8 professional themes
- ✅ High-quality image export
- ✅ Mock mode for testing

### Future Enhancements 🚀
- 🔲 ControlNet integration for pose preservation
- 🔲 IP-Adapter for face consistency
- 🔲 Background removal preprocessing
- 🔲 Custom background upload
- 🔲 Photo editing tools
- 🔲 Batch processing
- 🔲 User accounts and saved projects
- 🔲 Social media sharing
- 🔲 Fine-tuned models for family photos

## Architecture

```
┌─────────────┐         ┌─────────────┐         ┌──────────────┐
│   Next.js   │ ←────→  │   Express   │ ←────→  │  AI Provider │
│  Frontend   │  REST   │   Backend   │  API    │              │
│  (Port 3000)│         │  (Port 3001)│         │  - Replicate │
└─────────────┘         └─────────────┘         │  - OpenAI    │
                              │                 │  - Fal.ai    │
                              ▼                 └──────────────┘
                        ┌──────────┐
                        │  Sharp   │
                        │Processing│
                        └──────────┘
```

## Documentation

- **[AI Setup Guide](AI_SETUP.md)** - Configure AI providers and models
- **[Quick Start](QUICKSTART.md)** - Get up and running quickly
- **[API Documentation](#api-endpoints)** - Backend API reference

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Areas for Contribution
- New AI model integrations
- Additional themes and backgrounds
- ControlNet/IP-Adapter implementation
- Performance optimizations
- UI/UX improvements

## Cost Considerations

Running AI generation has costs:
- **Mock mode**: Free (testing only)
- **FLUX Schnell**: ~$0.01 per image
- **FLUX Dev**: ~$0.03 per image
- **DALL-E 3**: ~$0.08 per image

Budget accordingly for production use!

## License

MIT

---

Made with ❤️ using Next.js, Express, and AI ✨
