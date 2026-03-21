# Football Analytics Dashboard - Backend Setup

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
   - Navigate to Champions League section
   - Click on any Champions League button

### Testing the Backend

Test the backend API directly:
```bash
# Health check
http://localhost:3000/health

# Get Champions League matches
http://localhost:3000/api/competitions/CL/matches

# Get cache stats
http://localhost:3000/api/cache/stats
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/api/competitions/CL/matches` | Get all CL matches |
| GET | `/api/competitions/:code` | Get competition details |
| GET | `/api/competitions/:code/standings` | Get league standings |
| GET | `/api/teams/:id` | Get team details |
| POST | `/api/cache/clear` | Clear API cache |
| GET | `/api/cache/stats` | View cache statistics |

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
├── index.html              # Main landing page
├── champions-league.html   # CL dashboard with API integration
├── server.js               # Backend Express server
├── package.json            # Node.js dependencies
├── .env                    # Environment variables (API tokens)
├── chanpions/              # Video files
│   └── 9619e05073bec808551005c99ab8ba8a.mp4
└── README.md               # This file
```

## 🎯 Features

- ✅ **Backend Proxy**: Avoids CORS issues with external API
- ✅ **Caching**: 1-minute cache to reduce API calls
- ✅ **Error Handling**: Comprehensive error messages
- ✅ **Multiple Endpoints**: Support for various football-data.org endpoints
- ✅ **Live Reloading**: With nodemon in development mode

## 📝 Notes

- The backend runs on `http://localhost:3000`
- Frontend automatically connects to this backend
- No need to expose API token in frontend code
- Cache helps stay within API rate limits (10 requests/min for free tier)
