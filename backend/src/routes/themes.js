import express from 'express';
import { getAllThemes, getThemeById } from '../config/themes.js';

const router = express.Router();

// Get all available themes
router.get('/', (req, res) => {
  try {
    const themes = getAllThemes();
    res.json({ success: true, themes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get specific theme by ID
router.get('/:id', (req, res) => {
  try {
    const theme = getThemeById(req.params.id);
    if (!theme) {
      return res.status(404).json({ success: false, error: 'Theme not found' });
    }
    res.json({ success: true, theme });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
