#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('🚀 Global Markets Setup Wizard\n');
console.log('This will help you configure live API integration for real news and market data.\n');

const envTemplate = `# Global News & Markets - Environment Configuration

# News API Configuration
# Get your free API key from: https://newsapi.org/register
NEWS_API_KEY={{NEWS_API_KEY}}

# Alpha Vantage API (for financial data)
# Get your free API key from: https://www.alphavantage.co/support/#api-key
ALPHA_VANTAGE_API_KEY={{ALPHA_VANTAGE_API_KEY}}

# Server Configuration
PORT=3000
NODE_ENV=development

# Cache Configuration (in seconds)
CACHE_DURATION=300
CACHE_ENABLED=true

# API Request Limits
API_REQUEST_TIMEOUT=10000
MAX_ARTICLES_PER_REQUEST=50

# Enable/Disable Live APIs
USE_LIVE_NEWS_API={{USE_LIVE_NEWS_API}}
USE_LIVE_MARKET_API={{USE_LIVE_MARKET_API}}

# News API Sources (comma-separated)
PREFERRED_NEWS_SOURCES=reuters,bloomberg,financial-times,the-wall-street-journal,business-insider
`;

async function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

async function setup() {
    try {
        console.log('📝 Let\'s configure your API keys:\n');
        
        // Ask for NewsAPI key
        console.log('1. NewsAPI (for live financial news)');
        console.log('   - Visit: https://newsapi.org/register');
        console.log('   - Sign up for FREE (no credit card required)');
        console.log('   - Get 1,000 requests per day for free\n');
        
        const newsApiKey = await askQuestion('Enter your NewsAPI key (or press Enter to skip): ');
        
        // Ask for Alpha Vantage key
        console.log('\n2. Alpha Vantage (for live market data)');
        console.log('   - Visit: https://www.alphavantage.co/support/#api-key');
        console.log('   - Sign up for FREE (no credit card required)');
        console.log('   - Get 25 requests per day for free\n');
        
        const alphaVantageKey = await askQuestion('Enter your Alpha Vantage key (or press Enter to skip): ');
        
        // Configure settings
        const useLiveNews = newsApiKey ? 'true' : 'false';
        const useLiveMarkets = alphaVantageKey ? 'true' : 'false';
        
        // Generate .env file
        let envContent = envTemplate
            .replace('{{NEWS_API_KEY}}', newsApiKey || 'your_newsapi_key_here')
            .replace('{{ALPHA_VANTAGE_API_KEY}}', alphaVantageKey || 'your_alpha_vantage_key_here')
            .replace('{{USE_LIVE_NEWS_API}}', useLiveNews)
            .replace('{{USE_LIVE_MARKET_API}}', useLiveMarkets);
        
        fs.writeFileSync('.env', envContent);
        
        console.log('\n✅ Configuration complete!\n');
        
        if (newsApiKey || alphaVantageKey) {
            console.log('🎉 Live API integration enabled:');
            if (newsApiKey) console.log('   - 📰 Live news from Reuters, Bloomberg, WSJ, etc.');
            if (alphaVantageKey) console.log('   - 📈 Live market data for S&P 500, NASDAQ, currencies');
            console.log('   - 💾 Smart caching for better performance');
        } else {
            console.log('📁 Using local data only (you can add API keys to .env file later)');
        }
        
        console.log('\n🚀 Next steps:');
        console.log('   1. npm start');
        console.log('   2. Visit http://localhost:3000/\n');
        
        console.log('💡 Tip: Check http://localhost:3000/api/health to see API status\n');
        
    } catch (error) {
        console.error('❌ Setup failed:', error.message);
    } finally {
        rl.close();
    }
}

// Check if .env already exists
if (fs.existsSync('.env')) {
    console.log('⚠️  .env file already exists!');
    rl.question('Overwrite it? (y/N): ', (answer) => {
        if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
            setup();
        } else {
            console.log('Setup cancelled. You can manually edit .env or delete it and run setup again.');
            rl.close();
        }
    });
} else {
    setup();
}
