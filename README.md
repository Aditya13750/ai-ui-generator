# 🎨 AI UI Generator

Generate React UI components instantly using Groq AI. Describe what you want, and the AI creates production-ready code with live preview.

---

## 📋 Table of Contents

1. [What It Does](#-what-it-does)
2. [Quick Start](#-quick-start)
3. [Project Structure](#-project-structure)
4. [API Reference](#-api-reference)
5. [Architecture](#-architecture)
6. [Setup & Installation](#-setup--installation)
7. [Errors Fixed](#-errors-fixed)
8. [Environment Variables](#-environment-variables)
9. [Development](#-development)
10. [Troubleshooting](#-troubleshooting)

---

## 🎯 What It Does

- **AI-Powered Generation**: Describe UI components in plain English → Get React code instantly
- **Live Preview**: See generated components rendered in real-time
- **History & Rollback**: Save all generations and rollback to any previous version
- **3-Step AI Process**: Planner → Code Generator → Explainer
- **Security First**: Input validation, error handling, CORS protection
- **Clean Architecture**: Separated concerns (routes, controllers, models, middleware)

## 🚀 Quick Start

### 1. Get Groq API Key
```
https://console.groq.com/keys
→ Click "Create API Key"
→ Copy your key
```

### 2. Setup Environment
```bash
cp server/.env.example server/.env
# Edit server/.env and add your Groq API Key
```

### 3. Install & Run
```bash
# Terminal 1: Backend
cd server && npm install && npm run dev

# Terminal 2: Frontend
cd client && npm install && npm start
```

### 4. Visit & Generate
```
http://localhost:3000
Type: "Create a button"
Click: Generate ✨
```

---

## 📁 Project Structure

```
ai-ui-generator/
├── README.md                       ← Complete documentation
├── .env.example                    ← Copy to server/.env
├── client/                         ← React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── ui-library/
│   │   └── styles/
│   └── package.json
└── server/                         ← Express Backend
    ├── config/                     ← Configuration
    ├── middleware/                 ← Global middleware
    ├── controllers/                ← Business logic
    ├── services/                   ← AI logic
    ├── routes/                     ← API routes
    ├── models/                     ← Database schema
    ├── lib/                        ← Utilities
    ├── agents/                     ← AI agents
    ├── validators/                 ← Validators
    ├── utils/                      ← Helpers
    ├── index.js                    ← Main server
    └── package.json
```

---

## 🔌 API Endpoints

### Generate UI
```bash
POST /api/agent
Content-Type: application/json

{
  "userIntent": "Create a login form",
  "previousPlan": {}
}

Response:
{
  "success": true,
  "data": {
    "id": "...",
    "plan": {...},
    "code": "<>...</>",
    "explanation": "..."
  }
}
```

### Get History
```bash
GET /api/history              # Fetch all
GET /api/history/:id          # Fetch one
DELETE /api/history/:id       # Delete one
GET /api/health               # Health check
```

---

## 🏗️ Architecture

```
Routes → Middleware → Controllers → Services → Models → Database
         (validate)    (orchestrate)  (logic)
         (log)
         (error)
```

- **Routes**: Endpoint definitions
- **Middleware**: Input validation, logging, error handling
- **Controllers**: Business logic orchestration
- **Services**: AI & external API calls
- **Models**: Database schema
- **Config**: Centralized configuration

---

## 📚 Setup & Installation

### Prerequisites
```bash
node -v              # v16+ required
npm -v               # npm 8+
```

### Installation
```bash
# Backend
cd server
npm install
cp .env.example ../server/.env
# Edit server/.env with API key
npm run dev

# Frontend (new terminal)
cd client
npm install
npm start
```

### Environment Variables
```bash
# server/.env (CREATE THIS)
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/ai-ui-generator
AI_API_URL=https://api.groq.com/inference
AI_API_KEY=your_key_here

# client/.env (Should exist)
REACT_APP_API_URL=http://localhost:5000
```

### Testing
```bash
# Health check
curl http://localhost:5000/api/health

# Generate UI
curl -X POST http://localhost:5000/api/agent \
  -H "Content-Type: application/json" \
  -d '{"userIntent":"Create a button"}'

# Get history
curl http://localhost:5000/api/history
```

---

## ✅ Errors Fixed

1. **Module System** - All ES6 modules (consistent)
2. **Incomplete Code** - Fixed `uiAgent.js` explainer function
3. **Error Handling** - Changed `success: true` to `success: false` on errors
4. **Route Duplication** - Removed duplicate `getHistory` endpoint
5. **API Mismatch** - Client now calls correct `/api/agent` endpoint
6. **Response Format** - Standardized all responses: `{ success, data, error? }`

---

## 🛡️ Security

✅ Input validation  
✅ Global error handling  
✅ CORS protection  
✅ Request logging  
✅ Environment secrets  
✅ Graceful errors  

---

## 🧪 Development

```bash
# Backend (with auto-restart)
cd server && npm run dev

# Frontend (with hot reload)
cd client && npm start

# View generated code
# Check: client/src/store/uiGeneratorStore.js

# Modify components
# Edit: client/src/ui-library/*.jsx

# Add more allowed components
# Edit: server/lib/componentLibrary.js
```

---

## 📖 How It Works

1. User describes UI in plain English
2. AI Planner → Breaks down into components
3. AI Generator → Creates JSX code
4. AI Explainer → Documents decisions
5. Frontend → Shows live preview
6. Database → Saves for rollback

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB error | Start: `mongod` |
| Port in use | Kill: `lsof -i :5000 && kill -9 <PID>` |
| CORS error | Check `REACT_APP_API_URL` in client `.env` |
| AI error | Verify API key & quota in Groq console |
| API 404 | Use `/api/agent` not `/api/generate` |
| Module error | Run `npm install` in directory |

---

## 📊 Tech Stack

**Frontend**: React, Zustand, CSS  
**Backend**: Express.js, MongoDB, Groq AI  
**Security**: CORS, validation, error handling  

---

## 🎁 Features

✨ AI-powered UI generation  
✨ Live preview rendering  
✨ History & rollback support  
✨ 3-step AI process  
✨ Clean architecture  
✨ Production ready  

---

## 📞 Resources

- [Express Docs](https://expressjs.com/)
- [MongoDB Docs](https://mongoosejs.com/)
- [Groq API](https://groq.com/)
- [React Docs](https://react.dev/)
- [Zustand](https://zustand-demo.vercel.app/)

---

## 📝 Version

**v2.0.0** - Production Ready  
**Updated**: February 14, 2026  
**Status**: ✅ All errors fixed, architecture clean

---

**Happy Coding! 🚀**

## ✨ That's It!

Your AI UI Generator is ready to use. Just:

1. Get your free Firebase API key
2. Create `server/.env` with that key
3. Run `npm run dev` (backend) and `npm start` (frontend)
4. Visit http://localhost:3000
5. Start generating UIs! 🚀

**Questions?** Check the `.env` files to see all configuration options.

---

*Built with ❤️ using React, Express, and Google Gemini AI*
