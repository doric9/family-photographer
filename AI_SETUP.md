# AI Image Generation Setup Guide

This app uses **AI image generation** to create realistic family photos from individual pictures. The AI recognizes people in photos and generates a cohesive family portrait with natural poses and lighting.

## How It Works

1. **Upload**: Users upload individual photos of family members
2. **AI Analysis**: The system analyzes each photo
3. **Prompt Generation**: Creates a detailed prompt based on the selected theme
4. **AI Generation**: An AI model generates a realistic family photo
5. **Output**: Users receive a professional-looking family portrait

## Supported AI Providers

### 1. Replicate (Recommended)

**Best for**: FLUX and Stable Diffusion models with easy API access

```bash
# Get API token from https://replicate.com/account
REPLICATE_API_TOKEN=r8_xxx...

# Configure in backend/.env
AI_PROVIDER=replicate
AI_MODEL=flux-dev
```

**Available Models**:
- `flux-dev` - FLUX.1 Dev (highest quality, slower)
- `flux-schnell` - FLUX.1 Schnell (fast, 4 steps)
- `sdxl` - Stable Diffusion XL

**Pricing**: Pay-per-use, ~$0.01-0.05 per image

**Setup**:
1. Sign up at [replicate.com](https://replicate.com)
2. Get your API token from [Account Settings](https://replicate.com/account)
3. Add to `backend/.env`:
   ```
   AI_PROVIDER=replicate
   REPLICATE_API_TOKEN=r8_your_token_here
   AI_MODEL=flux-dev
   ```

### 2. OpenAI (DALL-E 3)

**Best for**: High-quality, reliable results with simple API

```bash
# Get API key from https://platform.openai.com
OPENAI_API_KEY=sk-xxx...

# Configure in backend/.env
AI_PROVIDER=openai
AI_MODEL=dalle-3
```

**Features**:
- DALL-E 3 for photorealistic images
- Built-in safety features
- Automatic quality enhancement

**Pricing**: ~$0.04-0.12 per image (varies by size)

**Setup**:
1. Create account at [platform.openai.com](https://platform.openai.com)
2. Generate API key from [API Keys](https://platform.openai.com/api-keys)
3. Add to `backend/.env`:
   ```
   AI_PROVIDER=openai
   OPENAI_API_KEY=sk-your_key_here
   AI_MODEL=dalle-3
   ```

### 3. Fal.ai

**Best for**: Fast inference, competitive pricing

```bash
# Get API key from https://fal.ai
FAL_KEY=xxx...

# Configure in backend/.env
AI_PROVIDER=fal
AI_MODEL=flux-dev
```

**Features**:
- Fast FLUX inference
- Competitive pricing
- Good for production scale

**Pricing**: Pay-per-use, typically lower than Replicate

**Setup**:
1. Sign up at [fal.ai](https://fal.ai)
2. Get your API key from dashboard
3. Add to `backend/.env`:
   ```
   AI_PROVIDER=fal
   FAL_KEY=your_key_here
   AI_MODEL=flux-dev
   ```

### 4. Mock (Testing)

**Best for**: Development and testing without API costs

```bash
# Configure in backend/.env
AI_PROVIDER=mock
```

**Features**:
- No API key required
- Uses simple image compositing
- Instant results
- Good for UI development

**Note**: This doesn't use actual AI generation - it's a fallback compositor for testing.

## Configuration

### Backend Environment (.env)

```bash
# Choose your provider
AI_PROVIDER=replicate  # Options: replicate, openai, fal, mock

# Set your model
AI_MODEL=flux-dev  # Options: flux-dev, flux-schnell, sdxl, dalle-3

# Add your API key (only for the provider you're using)
REPLICATE_API_TOKEN=r8_xxx...
# OR
OPENAI_API_KEY=sk-xxx...
# OR
FAL_KEY=xxx...
```

### Model Recommendations

| Model | Quality | Speed | Cost | Best For |
|-------|---------|-------|------|----------|
| **FLUX Dev** | ⭐⭐⭐⭐⭐ | 🐢 Slow | 💰💰 | Highest quality portraits |
| **FLUX Schnell** | ⭐⭐⭐⭐ | 🚀 Fast | 💰 | Quick previews, production |
| **DALL-E 3** | ⭐⭐⭐⭐ | 🐢 Medium | 💰💰💰 | Reliable, safe outputs |
| **SDXL** | ⭐⭐⭐ | 🐢 Medium | 💰 | Budget-friendly |
| **Mock** | ⭐ | ⚡ Instant | Free | Testing only |

## Advanced: Custom Models

### Using Custom Replicate Models

If you have a fine-tuned model on Replicate:

```javascript
// backend/src/services/aiGenerator.js
const model = 'your-username/your-model:version-hash';
```

### Using Local Models

For local deployment with ComfyUI or Automatic1111:

1. Set up local inference server
2. Modify `aiGenerator.js` to call local endpoint
3. Use IP-Adapter or ControlNet for character consistency

## Troubleshooting

### "API not configured" error
- Check that your API key is correctly set in `backend/.env`
- Ensure you've selected the right provider in `AI_PROVIDER`
- Restart the backend server after changing .env

### Slow generation
- Try `flux-schnell` instead of `flux-dev`
- Use smaller dimensions (1024x1024 instead of 1920x1280)
- Consider using Fal.ai for faster inference

### Poor quality results
- Use `flux-dev` or `dalle-3` for best quality
- Ensure input photos are well-lit and clear
- Try adjusting the theme description in `themes.js`

### API rate limits
- Implement request queuing
- Add retry logic with exponential backoff
- Consider caching results

## Next Steps

### Enhance AI Generation

1. **Add ControlNet**: Preserve exact poses from input photos
2. **Add IP-Adapter**: Maintain character faces more accurately
3. **Background Removal**: Extract people cleanly before generation
4. **Multi-stage Pipeline**:
   - Stage 1: Remove backgrounds
   - Stage 2: Generate scene
   - Stage 3: Composite with ControlNet

### Example Advanced Workflow

```javascript
// Pseudocode for advanced pipeline
const person1 = await removeBackground(photo1);
const person2 = await removeBackground(photo2);

const scene = await generateScene(theme);

const composite = await compositeWithControlNet({
  scene,
  people: [person1, person2],
  poses: [detectPose(person1), detectPose(person2)]
});
```

## Cost Estimation

### Example Costs (per image):

- **FLUX Dev** (Replicate): ~$0.03
- **FLUX Schnell** (Replicate): ~$0.01
- **DALL-E 3** (OpenAI): ~$0.08
- **SDXL** (Replicate): ~$0.02
- **Mock**: Free

For 1000 family photos/month:
- FLUX Schnell: ~$10/month
- FLUX Dev: ~$30/month
- DALL-E 3: ~$80/month

## Support

For issues or questions:
- Check [Replicate Docs](https://replicate.com/docs)
- Check [OpenAI API Docs](https://platform.openai.com/docs)
- Check [Fal.ai Docs](https://fal.ai/docs)

## Security Notes

⚠️ **Never commit API keys to version control**

- Always use `.env` files (already in `.gitignore`)
- Rotate keys regularly
- Use environment-specific keys (dev/staging/prod)
- Consider using secrets management (AWS Secrets Manager, etc.)

---

**Happy AI Family Photo Generation! 📸✨**
