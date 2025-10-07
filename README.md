# Global News & Markets

A comprehensive web platform providing real-time news coverage from around the world with a special focus on share markets and financial updates. Built with **Bloomberg-style** professional design and modern functionality.

## 🚀 Features

- 🌍 **Global News Coverage**: Latest financial news with realistic content
- 📈 **Live Market Updates**: Real-time stock market data and analysis  
- 💹 **Breaking News Ticker**: Animated scrolling ticker with latest updates
- 📱 **Responsive Design**: Works seamlessly across desktop and mobile devices
- 🔍 **Real-time Search**: Instant filtering across headlines and content
- 📊 **Professional Dashboard**: Bloomberg-inspired layout and design
- ⚡ **Backend API**: Express.js server with RESTful endpoints
- 🌐 **Live News Integration**: Real data from Reuters, Bloomberg, WSJ via NewsAPI
- 💹 **Live Market Data**: Real-time financial data via Alpha Vantage API
- 💾 **Smart Caching**: Memory-based caching with TTL for performance

## 🏗️ Architecture

### Frontend (Vanilla JavaScript)
- **Bloomberg-style design** with professional typography and colors
- **Template-based rendering** for dynamic content
- **Real-time search and filtering**
- **Responsive grid layouts**
- **Social sharing functionality**

### Backend (Node.js + Express)
- **RESTful API endpoints** for news, markets, trending, and breaking news
- **CORS enabled** for cross-origin requests
- **Static file serving** for the frontend
- **Fallback mechanism** when backend is offline

## 🛠️ Setup Instructions

### Prerequisites
- **Node.js** (version 14 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Navigate to the project directory**:
   ```powershell
   cd C:\Users\SHANTANU\Projects\global-news-market
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Configure API Keys (Optional - for live data)**:
   ```powershell
   # Copy the environment template
   copy .env.example .env
   
   # Edit .env file and add your API keys:
   # - NewsAPI: https://newsapi.org/register (FREE)
   # - Alpha Vantage: https://www.alphavantage.co/support/#api-key (FREE)
   ```

### Running the Application

#### Option 1: With Backend API (Recommended)
```powershell
# Start the backend server
npm start

# Or for development with auto-restart
npm run dev
```

The application will be available at:
- **Website**: http://localhost:3000/
- **API**: http://localhost:3000/api/

#### Option 2: Frontend Only (Static Files)
If you want to run just the frontend without the backend:
```powershell
# Open directly in browser
start src/index.html

# Or serve with Python (if installed)
python -m http.server 8000
# Then visit http://localhost:8000/src/
```

## 📡 API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/health` - Health check
- `GET /api/news` - Get news articles (with category and search filters)
- `GET /api/trending` - Get trending stories
- `GET /api/markets` - Get live market data
- `GET /api/breaking` - Get breaking news ticker items
- `POST /api/news` - Add new news article (for future admin functionality)

### API Usage Examples

```javascript
// Get all news
fetch('/api/news')

// Get technology news
fetch('/api/news?category=technology')

// Search news
fetch('/api/news?search=apple')

// Get market data
fetch('/api/markets')
```

## 🌐 Live API Integration

The system supports **real news and market data** from professional sources:

### **NewsAPI Integration**
- **📰 Sources**: Reuters, Bloomberg, Financial Times, Wall Street Journal, Business Insider
- **🔍 Search**: Real-time search across thousands of financial articles
- **📊 Categories**: Technology, Markets, Economics, World news
- **⏱️ Fresh Data**: Articles updated every few minutes

### **Financial Data APIs**
- **📈 Alpha Vantage**: Real-time stock prices for S&P 500, NASDAQ, currencies
- **💹 Live Updates**: Actual market data instead of simulated values
- **📅 Market Hours**: Respects trading hours and weekends

### **Smart Caching System**
- **💾 Memory Cache**: 5-minute TTL for news, 1-minute for markets
- **⚡ Performance**: Reduces API calls and improves response times
- **🗺️ Cache Stats**: Monitor cache hit rates via `/api/health`

## 🔄 Intelligent Fallback System

The system gracefully handles API failures:

- **✅ Live APIs Available**: Uses real data from NewsAPI + Alpha Vantage
- **💾 Cache Hit**: Serves cached data instantly when available
- **🔄 API Offline**: Falls back to local JSON data seamlessly
- **⏱️ Auto-Detection**: Checks API health on startup
- **🚨 Graceful Degradation**: Shows data source in API responses

## 📁 Project Structure

```
global-news-market/
├── src/                    # Frontend files
│   ├── index.html         # Main HTML structure
│   ├── styles.css         # Bloomberg-style CSS
│   └── app.js             # JavaScript with API integration
├── server/                # Backend files
│   ├── index.js          # Express server
│   └── data/
│       └── news.json     # Sample news data
├── package.json          # Dependencies and scripts
└── README.md             # This file
```

## 🎨 Design Features

- **Professional Color Scheme**: Black, white, and Bloomberg orange (#ff9900)
- **Typography**: Roboto font family for clean readability
- **Responsive Grid**: Auto-fitting layouts that adapt to screen size
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Interactive Elements**: Social sharing, bookmarking, and search

## 🚀 Development

For development with auto-restart:

```powershell
npm run dev
```

This uses `nodemon` to automatically restart the server when files change.

## 🔧 Environment Variables

You can customize the server with environment variables:

```powershell
# Set custom port
$env:PORT = 4000
npm start
```

## 🚀 Quick Start

```powershell
# Navigate to project
cd C:\Users\SHANTANU\Projects\global-news-market

# Install dependencies
npm install

# Start the backend server
npm start

# Visit http://localhost:3000/
```

**That's it!** Your professional Bloomberg-style news platform is ready! 🎉

## License

MIT License - feel free to use and modify as needed.
