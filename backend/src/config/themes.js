export const THEMES = [
  {
    id: 'studio-white',
    name: 'Classic Studio - White',
    description: 'Clean white studio background for a timeless professional look',
    background: {
      type: 'gradient',
      colors: ['#ffffff', '#f5f5f5'],
      direction: 'to bottom'
    },
    lighting: 'bright',
    positioning: 'centered'
  },
  {
    id: 'studio-gray',
    name: 'Studio Portrait - Gray',
    description: 'Professional gray backdrop with studio lighting',
    background: {
      type: 'gradient',
      colors: ['#e0e0e0', '#b0b0b0'],
      direction: 'to bottom'
    },
    lighting: 'soft',
    positioning: 'centered'
  },
  {
    id: 'living-room',
    name: 'Cozy Living Room',
    description: 'Warm and inviting home setting',
    background: {
      type: 'color',
      colors: ['#d4c5b9'],
      overlay: 'living-room-blur.jpg'
    },
    lighting: 'warm',
    positioning: 'natural'
  },
  {
    id: 'outdoor-garden',
    name: 'Garden Paradise',
    description: 'Beautiful outdoor garden setting',
    background: {
      type: 'gradient',
      colors: ['#87CEEB', '#98D8C8'],
      direction: 'to bottom',
      overlay: 'garden-blur.jpg'
    },
    lighting: 'natural',
    positioning: 'casual'
  },
  {
    id: 'beach-sunset',
    name: 'Beach Sunset',
    description: 'Golden hour beach vibes',
    background: {
      type: 'gradient',
      colors: ['#FFB347', '#FFCC99', '#87CEEB'],
      direction: 'to bottom'
    },
    lighting: 'golden',
    positioning: 'casual'
  },
  {
    id: 'holiday-festive',
    name: 'Holiday Festive',
    description: 'Festive background perfect for holiday cards',
    background: {
      type: 'gradient',
      colors: ['#8B0000', '#DC143C', '#F5F5DC'],
      direction: 'to bottom right'
    },
    lighting: 'warm',
    positioning: 'centered',
    decorations: ['snowflakes', 'sparkles']
  },
  {
    id: 'autumn-foliage',
    name: 'Autumn Colors',
    description: 'Warm fall colors backdrop',
    background: {
      type: 'gradient',
      colors: ['#FF8C42', '#C1666B', '#D4A574'],
      direction: 'to bottom'
    },
    lighting: 'warm',
    positioning: 'natural'
  },
  {
    id: 'spring-flowers',
    name: 'Spring Blooms',
    description: 'Fresh spring floral setting',
    background: {
      type: 'gradient',
      colors: ['#FFE5E5', '#FFF0F5', '#E6F3FF'],
      direction: 'to bottom'
    },
    lighting: 'soft',
    positioning: 'natural'
  }
];

export const getThemeById = (id) => {
  return THEMES.find(theme => theme.id === id);
};

export const getAllThemes = () => {
  return THEMES;
};
