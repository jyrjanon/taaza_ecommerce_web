# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Commands
- `npm run dev` - Start development server (uses webpack, runs on http://localhost:3000)
- `npm run build` - Create production build (uses webpack)
- `npm start` - Start production server
- `npm run lint` - Run ESLint to check code quality

### Notes
- This project uses Next.js 16.0.0 with React 19.2.0
- The project is configured to use webpack bundler (not Turbopack)
- Development server runs on port 3000 by default

## Architecture Overview

### Tech Stack
- **Framework**: Next.js 16.0.0 (App Router)
- **UI**: React 19.2.0, Tailwind CSS 4.1.16
- **Theming**: next-themes for light/dark mode
- **Icons**: lucide-react
- **Language**: TypeScript 5
- **Bundler**: Webpack

### Project Structure
- **app/**: Next.js App Router directory
  - `page.tsx` - Main homepage with Header, ProductCard components, and sections (hero, products carousel, download app, how it works, footer)
  - `layout.tsx` - Root layout with ThemeProvider, Geist fonts, and metadata
  - `globals.css` - Tailwind CSS v4 imports and theme variables
  - `components/theme-provider.tsx` - Wrapper for next-themes provider
- **public/**: Static assets (SVGs, images)
- **Path alias**: `@/*` maps to the root directory

### Key Architectural Patterns

#### Theme System
- Uses `next-themes` with class-based dark mode
- ThemeProvider wraps all content in layout.tsx
- Tailwind configured with `darkMode: 'class'`
- Theme toggle requires hydration check (`mounted` state) to prevent SSR mismatches
- Theme variables defined in globals.css using Tailwind v4's `@theme` blocks

#### Component Architecture
- Main page components are co-located in `app/page.tsx` (Header, ProductCard)
- Page is a client component (`"use client"`) due to interactive elements (mobile menu, theme toggle)
- Components accept theme state as props where needed

#### Styling Approach
- Tailwind CSS 4.x with PostCSS
- Custom CSS animations defined in JSX style blocks (scroll, float)
- Responsive design with mobile-first approach
- Glass morphism effects with backdrop-blur

### Important Configuration Details
- TypeScript target: ES2017
- ESLint uses Next.js config (eslint-config-next)
- Tailwind content paths include app/**, pages/**, components/**
- suppressHydrationWarning on html tag to prevent theme-related hydration errors

### Current Page Structure
The homepage (`app/page.tsx`) contains:
1. Header with navigation, theme toggle, mobile menu
2. Hero section with CTA
3. Auto-scrolling product carousel (infinite loop)
4. Download app section with store badges
5. "How It Works" 3-step process
6. Feature cards grid
7. Comprehensive footer with newsletter signup

### Product Data
- Currently uses mock product data in the homepage
- Products include: name, price, rating, reviews, tag, discount, imageUrl
- Product cards are clickable links to `/product/[id]`
