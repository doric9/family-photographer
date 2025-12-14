import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Create a background image based on theme configuration
 */
export async function createBackground(theme, width, height) {
  const { background } = theme;

  if (background.type === 'gradient') {
    // Create SVG gradient background
    const svg = createGradientSVG(background, width, height);
    return sharp(Buffer.from(svg));
  } else if (background.type === 'color') {
    // Create solid color background
    const color = background.colors[0];
    return sharp({
      create: {
        width,
        height,
        channels: 3,
        background: color
      }
    });
  }

  // Default white background
  return sharp({
    create: {
      width,
      height,
      channels: 3,
      background: { r: 255, g: 255, b: 255 }
    }
  });
}

/**
 * Create SVG gradient
 */
function createGradientSVG(background, width, height) {
  const { colors, direction = 'to bottom' } = background;

  let x1 = '0%', y1 = '0%', x2 = '0%', y2 = '100%';

  if (direction.includes('right')) {
    x2 = '100%';
    y2 = '0%';
  }
  if (direction.includes('bottom')) {
    y2 = '100%';
  }
  if (direction === 'to bottom right') {
    x2 = '100%';
    y2 = '100%';
  }

  const stops = colors.map((color, index) => {
    const offset = (index / (colors.length - 1)) * 100;
    return `<stop offset="${offset}%" style="stop-color:${color};stop-opacity:1" />`;
  }).join('\n');

  return `
    <svg width="${width}" height="${height}">
      <defs>
        <linearGradient id="grad" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">
          ${stops}
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grad)" />
    </svg>
  `;
}

/**
 * Calculate positioning for photos based on count and theme
 */
function calculatePositions(count, width, height, theme) {
  const positions = [];
  const margin = 50;
  const personWidth = Math.min(400, (width - margin * (count + 1)) / count);
  const personHeight = personWidth * 1.5; // Approximate person aspect ratio

  if (theme.positioning === 'centered') {
    // Center people in a row
    const totalWidth = personWidth * count + margin * (count - 1);
    const startX = (width - totalWidth) / 2;
    const y = (height - personHeight) / 2;

    for (let i = 0; i < count; i++) {
      positions.push({
        x: Math.round(startX + i * (personWidth + margin)),
        y: Math.round(y),
        width: Math.round(personWidth),
        height: Math.round(personHeight)
      });
    }
  } else if (theme.positioning === 'natural' || theme.positioning === 'casual') {
    // Slightly staggered arrangement
    const totalWidth = personWidth * count + margin * (count - 1);
    const startX = (width - totalWidth) / 2;
    const baseY = (height - personHeight) / 2;

    for (let i = 0; i < count; i++) {
      const yOffset = (i % 2 === 0) ? -20 : 20;
      positions.push({
        x: Math.round(startX + i * (personWidth + margin)),
        y: Math.round(baseY + yOffset),
        width: Math.round(personWidth),
        height: Math.round(personHeight)
      });
    }
  }

  return positions;
}

/**
 * Composite multiple photos onto background
 */
export async function compositeImages(background, photos, theme, options) {
  const { width, height } = options;
  const positions = calculatePositions(photos.length, width, height, theme);

  // Process each photo
  const compositeArray = [];

  for (let i = 0; i < photos.length; i++) {
    const photo = photos[i];
    const position = positions[i];

    try {
      // Get the photo path
      const photoPath = path.join(__dirname, '../../uploads', path.basename(photo.path || photo.filename));

      // Resize and process the photo
      const processedImage = await sharp(photoPath)
        .resize(position.width, position.height, {
          fit: 'contain',
          background: { r: 0, g: 0, b: 0, alpha: 0 }
        })
        .toBuffer();

      compositeArray.push({
        input: processedImage,
        top: position.y,
        left: position.x
      });
    } catch (error) {
      console.error(`Error processing photo ${i}:`, error);
      // Continue with other photos
    }
  }

  // Composite all images onto background
  return background.composite(compositeArray);
}

/**
 * Remove background from image (placeholder - would integrate with AI service)
 * For now, this just returns the original image
 */
export async function removeBackground(imagePath) {
  // In a production app, this would call an AI service like:
  // - remove.bg API
  // - @imgly/background-removal
  // - or a local ML model

  // For now, return the original image
  return sharp(imagePath);
}
