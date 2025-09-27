# ShreyaVerse

A beautiful React birthday wishes application for Shreya.

## Tech Stack

- **Frontend**: React with Vite, TypeScript, Tailwind CSS
- **Styling**: Tailwind CSS with custom romantic theme
- **Deployment**: Vercel (Static Site)

## Development Setup

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173` (default Vite port).

3. **Build for production:**
   ```bash
   npm run build
   ```

## Vercel Deployment

This project is configured for easy static deployment on Vercel:

1. **Connect your repository to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your Git repository

2. **Deploy:**
   - Vercel will automatically deploy when you push to your main branch
   - The build command `npm run build` will be used automatically
   - The output directory `dist` will be served as a static site
   - No environment variables required!

## Project Structure

```
├── client/                 # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Utility libraries
│   │   └── index.css       # Global styles
│   └── index.html
├── dist/                   # Build output (generated)
├── package.json
├── vercel.json            # Vercel deployment configuration
├── vite.config.ts         # Vite configuration
└── tsconfig.json          # TypeScript configuration
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run check` - TypeScript type checking

## Features

- 🎂 Beautiful birthday celebration page
- 💕 Romantic pink theme with custom animations
- ✨ Floating hearts and confetti animations
- 🎁 Interactive gift box overlay
- 📱 Fully responsive design
- 🎨 Custom CSS animations and effects

## Notes

- This is a static React application - no backend required
- Perfect for deploying birthday wishes or celebration pages
- All animations and interactions are client-side
- Optimized for fast loading and smooth animations
- Uses modern React with TypeScript and Tailwind CSS
