
# 🎬 CineMatch AI
### Discover Your Next Favorite Movie with Artificial Intelligence

CineMatch AI is an AI-powered movie recommendation platform that helps users discover movies based on their preferences, mood, favorite genres, and personalized prompts.

Instead of browsing through endless movie lists, users can describe what they want to watch and receive intelligent movie recommendations powered by Google Gemini AI and LangChain.

## ✨ Features

- 🤖 AI-powered movie recommendations
- 🎭 Genre-based movie discovery
- 😊 Mood-based recommendations
- 💬 Personalized natural-language prompts
- ⭐ Movie ratings
- 🎬 Movie details including cast, year, and genres
- ⚡ Fast and responsive user interface
- 🌙 Modern dark cinematic design

## 🛠️ Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons

### Backend
- Node.js
- Express.js
- TypeScript
- LangChain
- Google Gemini AI
- Zod

## 📁 Project Structure
Langchain/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── types/
│   └── README.md
│
├── backend/
│   ├── src/
│   ├── package.json
│   └── README.md
│
└── README.md

## 🚀 Getting Started

### 1. Clone the Repository
git clone https://github.com/manoj-kunwar/Langchain.git
cd Langchain

### 2. Setup Backend

cd backend
npm install


Create a `.env` file and configure your Gemini API key.

Start the backend:
npm run dev


### 3. Setup Frontend

Open another terminal:
cd frontend
npm install


Create a `.env.local` file:
NEXT_PUBLIC_API_URL=http://localhost:8000


Start the frontend:
npm run dev


Open:

http://localhost:3000

## 🔗 API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/api/recommed` | Generate movie recommendations |

### Example Request

json
{
  "userPrompt": "Suggest romantic movies for a rainy night",
  "genre": "Romantic",
  "mood": "Relaxed",
  "count": 2
}


## 🔐 Environment Variables

Never commit API keys or private credentials to GitHub.

Configure environment variables separately for the frontend and backend.

## 🎯 Project Goal

The goal of CineMatch AI is to make movie discovery more personalized, intelligent, and enjoyable through conversational AI.

## 👨‍💻 Author

**Manoj Kunwar**

GitHub: https://github.com/manoj-kunwar

---

⭐ If you like this project, consider giving it a star!
