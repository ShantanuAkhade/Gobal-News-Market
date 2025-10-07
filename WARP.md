# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A modern, responsive news platform delivering global news coverage and financial market updates. Features dynamic content rendering, search functionality, dark mode, and trending articles. Built with vanilla HTML, CSS, and JavaScript for optimal performance.

## Development Commands

### Running the Application
```bash
# Open the main application file directly in browser
start src/index.html
# Or serve locally with Python (if available)
python -m http.server 8000
# Or with Node.js (if available)
npx serve src
```

### Development Server
Since this is a static site, any local HTTP server can be used:
- Open `src/index.html` directly in browser for quick development
- Use `Live Server` extension in VS Code for auto-reload during development
- Python: `python -m http.server 8000` then navigate to `http://localhost:8000/src/`

## Architecture & Code Structure

### File Organization
- **`src/index.html`** - Main application structure with semantic sections
- **`src/styles.css`** - Complete CSS styling with responsive design
- **`src/app.js`** - All JavaScript functionality and interactions

### Core JavaScript Modules
The `app.js` file contains several key functional areas:
- **Navigation System** - Smooth scrolling, active state management, scroll-based navigation updates
- **Market Data Simulation** - Real-time market index updates with animations and hover effects
- **Auto-refresh System** - Periodic updates for market data (30s) and news timestamps (60s)
- **Dynamic News Feed** - Template-based rendering of news articles with real images from major outlets (CNN, Reuters, BBC, AP, WSJ, NPR)
- **Search & Filtering** - Real-time search across headlines and summaries, category-based filtering
- **Theme System** - Dark/light mode toggle with localStorage persistence
- **Trending Section** - Interactive trending topics with click handlers
- **Notification System** - Toast-style notifications with animations
- **Keyboard Shortcuts** - `M` for Markets, `N` for News, `T` for Top
- **Utility Functions** - Number formatting, currency formatting, and data helpers

### CSS Architecture
- **Mobile-first responsive design** with breakpoints at 768px and 480px
- **CSS Grid layouts** for news cards, market dashboard, and featured articles
- **Dark mode support** with theme-aware color variables
- **Enhanced topbar** with search input and theme toggle
- **Category filter pills** with active state styling
- **News card images** with proper aspect ratios and object-fit
- **Gradient backgrounds** and consistent color scheme
- **Smooth animations** and hover effects throughout

### Key Features Implementation
- **Smooth Navigation** - Uses `scrollIntoView` with smooth behavior
- **Market Data Updates** - Simulated real-time updates with visual feedback
- **Interactive Market Cards** - Click handlers show detailed market information
- **Featured Article Layout** - Two-column layout with large image and detailed content
- **Dynamic News Rendering** - Template-based article generation with real news images
- **Real-time Search** - Instant filtering as user types, searches both headlines and content
- **Category Filtering** - Pills-based UI for filtering by World, Business, Technology, Markets, Science, Sports
- **Dark Mode Toggle** - Persistent theme switching with localStorage
- **Trending Topics** - Interactive list with click handlers
- **Responsive News Grid** - Auto-fitting grid layout that adapts to screen size

### Data Flow
1. DOM content loads → Initialize all systems (navigation, markets, theme, news feed, trending, search)
2. News articles render from `NEWS_DATA` array with real images from major news outlets
3. Featured article displays prominently with two-column layout
4. Market data updates every 30 seconds with visual animations  
5. News timestamps update every 60 seconds for freshness
6. Search and filter interactions update displayed articles in real-time
7. Theme changes persist to localStorage and apply immediately
8. User interactions trigger smooth scrolling and notifications

### Future Enhancement Areas
Per README.md, planned improvements include:
- News API integration for real data
- Real-time stock data feeds
- User preferences and filtering
- Mobile app development

## Important Implementation Notes

- All JavaScript functions are designed to work without external dependencies
- Market data is currently simulated - real API integration points are prepared
- News images are sourced from major outlets: CNN, Reuters, BBC, AP News, WSJ, NPR
- Search functionality works across article titles and summaries with instant results
- Theme system supports both light and dark modes with full UI adaptation
- The notification system provides user feedback for all major interactions
- Template-based rendering allows easy expansion of news article structure
- CSS uses Inter font from Google Fonts with fallback to system fonts
- Color scheme: Primary (#667eea, #764ba2), Success (#27ae60), Error (#e74c3c)
- Dark mode: Background (#0f172a), Cards (#0b1220), Text (#e2e8f0)
