# Quick Start Guide

Get your Family Photographer app running in 3 simple steps!

## Prerequisites

- Node.js 18+ installed
- npm or yarn

## Installation

### 1. Install all dependencies

From the root directory, run:

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install && cd ..

# Install frontend dependencies
cd frontend && npm install && cd ..
```

Or use the convenience script:

```bash
npm run install:all
```

### 2. Start the development servers

From the root directory:

```bash
npm run dev
```

This will start both servers:
- **Backend API**: http://localhost:3001
- **Frontend**: http://localhost:3000

### 3. Open the app

Navigate to http://localhost:3000 in your browser.

## How to Use

1. **Upload Photos**: Drag and drop or select individual photos of family members
2. **Choose Theme**: Select from 8 professional backgrounds (studio, garden, beach, etc.)
3. **Create**: Click "Create Family Photo" to generate your composite
4. **Download**: Save your beautiful family portrait!

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express
- **Image Processing**: Sharp

## Project Structure

```
family-photographer/
├── frontend/          # Next.js application
│   ├── app/          # Next.js app directory
│   ├── components/   # React components
│   └── types/        # TypeScript types
├── backend/          # Express API
│   ├── src/
│   │   ├── routes/   # API endpoints
│   │   ├── services/ # Business logic
│   │   └── config/   # Configuration
│   └── uploads/      # Uploaded and generated images
└── README.md
```

## Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only the frontend
- `npm run dev:backend` - Start only the backend

## Troubleshooting

### Port already in use

If port 3000 or 3001 is already in use:

1. Change the frontend port in `frontend/package.json`:
   ```json
   "dev": "next dev -p 3002"
   ```

2. Change the backend port in `backend/.env`:
   ```
   PORT=3003
   ```

3. Update the API URL in `frontend/.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3003
   ```

### Images not loading

Make sure the backend server is running on port 3001 and check the browser console for CORS errors.

## Next Steps

- Add AI-powered background removal (integrate with remove.bg or @imgly/background-removal)
- Implement smart person positioning
- Add more themes and customization options
- Deploy to production (Vercel for frontend, any Node.js host for backend)

Enjoy creating beautiful family photos!
