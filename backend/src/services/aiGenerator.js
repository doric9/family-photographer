import Replicate from 'replicate';
import OpenAI from 'openai';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * AI-Powered Family Photo Generator
 * Supports multiple AI providers for realistic family photo composition
 */
class AIPhotoGenerator {
  constructor() {
    this.provider = process.env.AI_PROVIDER || 'mock';
    this.model = process.env.AI_MODEL || 'flux-dev';

    // Initialize API clients
    if (this.provider === 'replicate' && process.env.REPLICATE_API_TOKEN) {
      this.replicate = new Replicate({
        auth: process.env.REPLICATE_API_TOKEN,
      });
    }

    if (this.provider === 'openai' && process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
  }

  /**
   * Generate a family photo using AI
   * @param {Array} photos - Array of photo objects with paths
   * @param {Object} theme - Theme configuration
   * @param {Object} options - Generation options
   */
  async generateFamilyPhoto(photos, theme, options = {}) {
    console.log(`🤖 Generating family photo using ${this.provider} provider...`);

    const { width = 1920, height = 1280 } = options;

    // Build the prompt based on theme and photo count
    const prompt = this.buildPrompt(photos, theme);

    switch (this.provider) {
      case 'replicate':
        return await this.generateWithReplicate(prompt, photos, width, height);

      case 'openai':
        return await this.generateWithOpenAI(prompt, width, height);

      case 'fal':
        return await this.generateWithFal(prompt, photos, width, height);

      case 'mock':
      default:
        return await this.generateMockComposite(photos, theme, width, height);
    }
  }

  /**
   * Build AI prompt based on theme and photos
   */
  buildPrompt(photos, theme) {
    const personCount = photos.length;
    const personWord = personCount === 1 ? 'person' : 'people';

    const themeDescriptions = {
      'studio-white': 'professional white studio background with soft lighting',
      'studio-gray': 'elegant gray studio background with professional portrait lighting',
      'living-room': 'cozy living room interior with warm ambient lighting and home decor',
      'outdoor-garden': 'beautiful garden setting with lush greenery and natural daylight',
      'beach-sunset': 'beach at golden hour sunset with warm orange and pink sky',
      'holiday-festive': 'festive holiday setting with decorations and warm lighting',
      'autumn-foliage': 'autumn outdoor setting with colorful fall foliage',
      'spring-flowers': 'spring garden with blooming flowers and soft natural light',
    };

    const themeDesc = themeDescriptions[theme.id] || theme.description;

    const prompt = `Professional family portrait photograph of ${personCount} ${personWord} posed naturally together in a ${themeDesc}. ` +
      `High quality, sharp focus, professional photography, natural poses, genuine smiles, looking at camera. ` +
      `The subjects should be clearly visible and well-lit, positioned in a pleasing composition. ` +
      `Photorealistic, 8k quality, professional family photography.`;

    return prompt;
  }

  /**
   * Generate using Replicate API (FLUX, SDXL, etc.)
   */
  async generateWithReplicate(prompt, photos, width, height) {
    if (!this.replicate) {
      throw new Error('Replicate API not configured');
    }

    try {
      console.log('📝 Prompt:', prompt);

      // Use FLUX Dev or FLUX Schnell
      const modelMap = {
        'flux-dev': 'black-forest-labs/flux-dev',
        'flux-schnell': 'black-forest-labs/flux-schnell',
        'sdxl': 'stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b',
      };

      const model = modelMap[this.model] || modelMap['flux-dev'];

      const output = await this.replicate.run(model, {
        input: {
          prompt: prompt,
          width: width,
          height: height,
          num_outputs: 1,
          guidance_scale: 7.5,
          num_inference_steps: this.model === 'flux-schnell' ? 4 : 28,
        }
      });

      // Download the generated image
      const imageUrl = Array.isArray(output) ? output[0] : output;
      return await this.downloadImage(imageUrl);

    } catch (error) {
      console.error('Replicate generation error:', error);
      throw error;
    }
  }

  /**
   * Generate using OpenAI DALL-E 3
   */
  async generateWithOpenAI(prompt, width, height) {
    if (!this.openai) {
      throw new Error('OpenAI API not configured');
    }

    try {
      // DALL-E 3 only supports specific sizes
      const size = width > height ? '1792x1024' : '1024x1792';

      const response = await this.openai.images.generate({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: size,
        quality: 'hd',
      });

      const imageUrl = response.data[0].url;
      return await this.downloadImage(imageUrl);

    } catch (error) {
      console.error('OpenAI generation error:', error);
      throw error;
    }
  }

  /**
   * Generate using Fal.ai
   */
  async generateWithFal(prompt, photos, width, height) {
    const FAL_KEY = process.env.FAL_KEY;

    if (!FAL_KEY) {
      throw new Error('Fal.ai API key not configured');
    }

    try {
      const response = await axios.post(
        'https://fal.run/fal-ai/flux/dev',
        {
          prompt: prompt,
          image_size: {
            width: width,
            height: height,
          },
          num_inference_steps: 28,
          guidance_scale: 7.5,
        },
        {
          headers: {
            'Authorization': `Key ${FAL_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const imageUrl = response.data.images[0].url;
      return await this.downloadImage(imageUrl);

    } catch (error) {
      console.error('Fal.ai generation error:', error);
      throw error;
    }
  }

  /**
   * Mock generator for testing (uses simple compositing)
   */
  async generateMockComposite(photos, theme, width, height) {
    console.log('🎭 Using mock AI generator (simple compositing for testing)');

    // Import the simple compositor as fallback
    const { createBackground, compositeImages } = await import('./imageProcessor.js');

    const background = await createBackground(theme, width, height);
    const composite = await compositeImages(background, photos, theme, { width, height });

    return composite;
  }

  /**
   * Download image from URL and return as Sharp instance
   */
  async downloadImage(url) {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    return sharp(Buffer.from(response.data));
  }

  /**
   * Extract and prepare person from photo
   * This would use background removal in production
   */
  async extractPerson(photoPath) {
    // In production, use background removal AI
    // For now, just return the original image
    return sharp(photoPath);
  }
}

// Export singleton instance
const aiGenerator = new AIPhotoGenerator();
export default aiGenerator;
