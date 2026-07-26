# Football Analytics Dashboard - Multi-League Platform

## 🌟 Overview

A modern, cinematic football analytics dashboard featuring real-time data from multiple leagues:
- **UEFA Champions League** ⭐
- **Premier League** 🦁  
- **La Liga** 🇪🇸

Built with a Node.js/Express backend proxy to fetch live data from Football-Data.org API.

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   - The `.env` file is already configured with your API token
   - You can modify it if needed:
     ```
     FOOTBALL_API_TOKEN=your_token_here
     PORT=3000
     ```

3. **Start the Backend Server**
   
   For development (auto-reload on changes):
   ```bash
   npm run dev
   ```
   
   For production:
   ```bash
   npm start
   ```

4. **Open the Frontend**
   - Open `index.html` in your browser
   - Choose from three league dashboards:
     - Champions League (Blue theme)
     - Premier League (Purple/Green theme)
     - La Liga (Red/Gold theme)


## 🌐 Cloud Deployment Guide

Because this application uses a **Node.js Express backend proxy** to securely fetch data from Football-Data.org and prevent CORS issues, hosting static files alone (like standard GitHub Pages without a backend) will not execute `server.js`.

### Recommended Platform: Render.com (Free & Easy)
1. Push your repository to GitHub (`AlwinJoY007/FOOTBALL_DASHBOARD`).
2. Log into [Render.com](https://render.com) and click **New +** -> **Web Service**.
3. Connect your repository `AlwinJoY007/FOOTBALL_DASHBOARD`.
4. Configure settings:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `FOOTBALL_API_TOKEN`: `0d32ecdb9a1d483a9d78d599fbe110cf`
6. Click **Create Web Service**. Render will build and host both your frontend and API backend!

---

## 📡 API Endpoints

### League Matches
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/competitions/CL/matches` | Champions League matches |
| GET | `/api/competitions/PL/matches` | Premier League matches |
| GET | `/api/competitions/PD/matches` | La Liga matches |

### Standings & Scorers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/competitions/:code/standings` | League table/standings |
| GET | `/api/competitions/:code/scorers` | Top scorers (goals & assists) |

### General
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/api/competitions/:code` | Competition details |
| GET | `/api/teams/:id` | Team details |
| POST | `/api/cache/clear` | Clear API cache |
| GET | `/api/cache/stats` | Cache statistics |

## 🔧 Troubleshooting

### "Unable to load match data" error

1. Make sure the backend server is running:
   ```bash
   npm start
   ```

2. Check if port 3000 is available

3. Verify your API token in `.env` file

4. Check console for detailed error messages

### CORS Issues

The backend is configured with CORS enabled. If you still face issues:
- Ensure backend is running on `http://localhost:3000`
- Check browser console for CORS errors

### API Rate Limiting

The backend includes caching to avoid hitting API rate limits:
- Cache duration: 1 minute
- Clear cache: `POST /api/cache/clear`

## 📦 Project Structure

```
football/
├── index.html                  # Main landing page with league selection
├── champions-league.html       # UCL dashboard (Blue theme)
├── premier-league.html         # PL dashboard (Purple/Green theme)
├── la-liga.html                # La Liga dashboard (Red/Gold theme)
├── server.js                   # Backend Express server & static file host
├── package.json                # Node.js dependencies
├── .env                        # Environment variables (API tokens)
├── champions/                  # Video files
│   ├── 9619e05073bec808551005c99ab8ba8a.mp4
│   └── premier.mp4
└── README.md                   # Documentation
```

## 🎯 Features

### Dashboard Features
- ✅ **Multi-League Support**: Three league-specific dashboards with unique color themes
- ✅ **Real-Time Match Data**: Live scores, fixtures, and results
- ✅ **Dynamic Standings**: League tables updated from API
- ✅ **Top Scorers & Assists**: Player statistics with smart fallback rankings
- ✅ **Match Filters**: All, Live, Finished, Upcoming
- ✅ **Pagination**: Show first 10 matches with "See More" option
- ✅ **Team Crests**: Display team logos from API
- ✅ **Responsive Design**: Mobile-friendly layout
- ✅ **Smooth Animations**: Cinematic sports theme

### Backend Features
- ✅ **Backend Proxy**: Avoids CORS issues with external API
- ✅ **Caching**: 1-minute cache to reduce API calls
- ✅ **Error Handling**: Comprehensive error messages
- ✅ **Multiple Endpoints**: Support for various football-data.org endpoints
- ✅ **Live Reloading**: With nodemon in development mode
- ✅ **Secure**: API tokens stored in environment variables

## 🎨 League Themes

| League | Colors | Emoji | API Code |
|--------|--------|-------|----------|
| **Champions League** | Blue/White | ⭐ | CL |
| **Premier League** | Purple (#3d195b) / Green (#00ff85) | 🦁 | PL |
| **La Liga** | Red (#ee2e4e) / Gold (#fbbf24) | 🇪🇸 | PD |

## 🔧 Troubleshooting

## 📝 Additional Notes

### Important
- The backend MUST run continuously for dashboards to work
- Backend runs on `http://localhost:3000`
- Frontend automatically connects to this backend
- No need to expose API token in frontend code
- Cache helps stay within API rate limits (10 requests/min for free tier)

### API Information
- Data source: Football-Data.org
- Free tier: 10 requests per minute
- Caching strategy: 1-minute cache duration
- Supported competitions: CL, PL, PD (Primera División)

### Development Tips
- Use `npm run dev` for auto-reload during development
- Check browser console for API response logs
- Use `test-overview.html` to verify API connectivity
- Clear cache if data seems stale: `POST /api/cache/clear`
