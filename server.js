const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const FOOTBALL_API_TOKEN = process.env.FOOTBALL_API_TOKEN;
const FOOTBALL_API_URL = process.env.FOOTBALL_API_URL;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Rate limiting to avoid hitting API limits
const requestCache = new Map();
const CACHE_DURATION = 60000; // 1 minute cache

// Helper function to make API requests with caching
async function fetchFromFootballAPI(endpoint) {
    const cacheKey = endpoint;
    const cachedData = requestCache.get(cacheKey);
    
    if (cachedData && (Date.now() - cachedData.timestamp) < CACHE_DURATION) {
        console.log('Returning cached data for:', endpoint);
        return cachedData.data;
    }

    try {
        console.log('Fetching from API:', endpoint);
        const response = await axios.get(`${FOOTBALL_API_URL}${endpoint}`, {
            headers: {
                'X-Auth-Token': FOOTBALL_API_TOKEN,
                'Content-Type': 'application/json'
            }
        });
        
        const data = response.data;
        requestCache.set(cacheKey, {
            data: data,
            timestamp: Date.now()
        });
        
        return data;
    } catch (error) {
        console.error('API Error:', error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to fetch from football API');
    }
}

// Routes

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Football Analytics Backend is running',
        timestamp: new Date().toISOString()
    });
});

// Get Champions League matches
app.get('/api/competitions/CL/matches', async (req, res) => {
    try {
        const data = await fetchFromFootballAPI('/competitions/CL/matches');
        res.json(data);
    } catch (error) {
        console.error('Error fetching CL matches:', error);
        res.status(500).json({ 
            error: 'Failed to fetch Champions League matches',
            message: error.message 
        });
    }
});

// Get Premier League matches
app.get('/api/competitions/PL/matches', async (req, res) => {
    try {
        const data = await fetchFromFootballAPI('/competitions/PL/matches');
        res.json(data);
    } catch (error) {
        console.error('Error fetching PL matches:', error);
        res.status(500).json({ 
            error: 'Failed to fetch Premier League matches',
            message: error.message 
        });
    }
});

// Get La Liga matches
app.get('/api/competitions/PD/matches', async (req, res) => {
    try {
        const data = await fetchFromFootballAPI('/competitions/PD/matches');
        res.json(data);
    } catch (error) {
        console.error('Error fetching PD matches:', error);
        res.status(500).json({ 
            error: 'Failed to fetch La Liga matches',
            message: error.message 
        });
    }
});

// Get specific competition
app.get('/api/competitions/:competitionCode', async (req, res) => {
    try {
        const { competitionCode } = req.params;
        const data = await fetchFromFootballAPI(`/competitions/${competitionCode}`);
        res.json(data);
    } catch (error) {
        console.error('Error fetching competition:', error);
        res.status(500).json({ 
            error: 'Failed to fetch competition data',
            message: error.message 
        });
    }
});

// Get competition standings
app.get('/api/competitions/:competitionCode/standings', async (req, res) => {
    try {
        const { competitionCode } = req.params;
        const data = await fetchFromFootballAPI(`/competitions/${competitionCode}/standings`);
        res.json(data);
    } catch (error) {
        console.error('Error fetching standings:', error);
        res.status(500).json({ 
            error: 'Failed to fetch standings',
            message: error.message 
        });
    }
});

// Get team details
app.get('/api/teams/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await fetchFromFootballAPI(`/teams/${id}`);
        res.json(data);
    } catch (error) {
        console.error('Error fetching team:', error);
        res.status(500).json({ 
            error: 'Failed to fetch team data',
            message: error.message 
        });
    }
});

// Get top scorers for a competition
app.get('/api/competitions/:competitionCode/scorers', async (req, res) => {
    try {
        const { competitionCode } = req.params;
        const data = await fetchFromFootballAPI(`/competitions/${competitionCode}/scorers`);
        res.json(data);
    } catch (error) {
        console.error('Error fetching scorers:', error);
        res.status(500).json({ 
            error: 'Failed to fetch top scorers',
            message: error.message 
        });
    }
});

// Clear cache endpoint (useful for testing)
app.post('/api/cache/clear', (req, res) => {
    requestCache.clear();
    res.json({ message: 'Cache cleared successfully' });
});

// Get cache stats
app.get('/api/cache/stats', (req, res) => {
    res.json({ 
        cachedEndpoints: requestCache.size,
        cacheKeys: Array.from(requestCache.keys())
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server Error:', err.stack);
    res.status(500).json({ 
        error: 'Internal server error',
        message: err.message 
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Endpoint not found',
        message: `Cannot ${req.method} ${req.path}`
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🏆 Football Analytics Backend Server                   ║
║                                                           ║
║   Server running on: http://localhost:${PORT}             ║
║   API Token configured: ${FOOTBALL_API_TOKEN ? 'Yes' : 'No'}           ║
║                                                           ║
║   Available endpoints:                                    ║
║   - GET  /health                                          ║
║   - GET  /api/competitions/CL/matches (Champions League) ║
║   - GET  /api/competitions/PL/matches (Premier League)   ║
║   - GET  /api/competitions/PD/matches (La Liga)          ║
║   - GET  /api/competitions/:competitionCode               ║
║   - GET  /api/competitions/:competitionCode/standings     ║
║   - GET  /api/competitions/:competitionCode/scorers       ║
║   - GET  /api/teams/:id                                   ║
║   - POST /api/cache/clear                                 ║
║   - GET  /api/cache/stats                                 ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    `);
});
