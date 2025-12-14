import express from 'express';
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { getThemeById } from '../config/themes.js';
import { createBackground, compositeImages } from '../services/imageProcessor.js';
import aiGenerator from '../services/aiGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

// Create composite image using AI
router.post('/create', async (req, res) => {
  try {
    const { photos, themeId, options = {} } = req.body;

    if (!photos || !Array.isArray(photos) || photos.length === 0) {
      return res.status(400).json({ success: false, error: 'No photos provided' });
    }

    if (!themeId) {
      return res.status(400).json({ success: false, error: 'Theme ID is required' });
    }

    const theme = getThemeById(themeId);
    if (!theme) {
      return res.status(404).json({ success: false, error: 'Theme not found' });
    }

    // Default dimensions
    const width = options.width || 1920;
    const height = options.height || 1280;

    console.log(`🎨 Generating AI family photo with ${photos.length} people in theme: ${theme.name}`);

    // Use AI to generate realistic family photo
    const compositeImage = await aiGenerator.generateFamilyPhoto(photos, theme, {
      width,
      height,
      ...options
    });

    // Save the composite image
    const outputFilename = `ai-family-${uuidv4()}.jpg`;
    const outputPath = path.join(__dirname, '../../uploads', outputFilename);

    await compositeImage
      .jpeg({ quality: 90 })
      .toFile(outputPath);

    res.json({
      success: true,
      message: 'AI-generated family photo created successfully',
      image: {
        filename: outputFilename,
        path: `/uploads/${outputFilename}`,
        theme: theme.name,
        aiGenerated: true,
        provider: process.env.AI_PROVIDER || 'mock'
      }
    });
  } catch (error) {
    console.error('AI composite creation error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Preview composite (returns base64 for quick preview)
router.post('/preview', async (req, res) => {
  try {
    const { photos, themeId, options = {} } = req.body;

    if (!photos || !Array.isArray(photos) || photos.length === 0) {
      return res.status(400).json({ success: false, error: 'No photos provided' });
    }

    const theme = getThemeById(themeId) || { id: 'studio-white', name: 'Classic Studio' };

    // Smaller dimensions for preview
    const width = 800;
    const height = 533;

    const background = await createBackground(theme, width, height);
    const compositeImage = await compositeImages(background, photos, theme, {
      width,
      height,
      ...options
    });

    const buffer = await compositeImage.jpeg({ quality: 70 }).toBuffer();
    const base64 = buffer.toString('base64');

    res.json({
      success: true,
      preview: `data:image/jpeg;base64,${base64}`
    });
  } catch (error) {
    console.error('Preview creation error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
