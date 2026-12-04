
# ⚙️ CineMatch AI - Backend

The backend of CineMatch AI is built using Node.js, Express.js, TypeScript, LangChain, and Google Gemini AI.

It processes user preferences and generates structured movie recommendations using an AI-powered recommendation engine.

## 🚀 Technologies

- Node.js
- Express.js
- TypeScript
- LangChain
- Google Gemini AI
- Zod
- CORS

## ✨ Features

- AI-powered movie recommendation generation
- Natural-language prompt processing
- Genre-based recommendations
- Mood-based recommendations
- Configurable recommendation count
- Structured AI responses using Zod
- REST API architecture
- Error handling and JSON responses

## 📁 Folder Structure
backend/
├── src/
│   ├── controllers/
│   │   └── recommendation.controller.ts
│   ├── routes/
│   │   └── recommendation.routes.ts
│   ├── services/
│   │   └── recommendation.service.ts
│   ├── schemas/
│   │   └── recommendation.schema.ts
│   └── server.ts
│
├── .env
├── .env.example
├── package.json
├── tsconfig.json
└── README.md


*Adjust the structure above to match your actual source files.*

## ⚙️ Installation

### 1. Clone Repository
git clone https://github.com/manoj-kunwar/Langchain.git
cd Langchain/backend


### 2. Install Dependencies
npm install


### 3. Environment Variables
Create a `.env` file in the backend directory.
PORT=8000
GOOGLE_API_KEY=your_gemini_api_key


Use the exact environment variable name expected by your backend code.
Get your Gemini API key from:

https://aistudio.google.com/apikey

### 4. Run Development Server
npm run dev

Backend runs at:
http://localhost:8000

## 🔗 API Documentation

### Health Check

**GET** `/health`

Example response:
json
{
  "status": "ok"
}


### Generate Movie Recommendations

**POST** `/api/recommed`

Request body:
json
{
  "userPrompt": "Suggest movies for a rainy night",
  "genre": "Romantic",
  "mood": "Relaxed",
  "count": 2
}


Example response structure:
json
{
  "success": true,
  "recommendations": {
    "movies": [
      {
        "title": "Example Movie",
        "year": 2024,
        "genre": ["Romantic", "Drama"],
        "cast": ["Actor Name"],
        "reason": "A suitable movie for a relaxed evening.",
        "rating": 8.5
      }
    ]
  }
}


The movie above is illustrative, not a guaranteed API result.

## 🧠 AI Recommendation Workflow

1. Receive user preferences through the API.
2. Validate recommendation parameters.
3. Build an AI prompt using LangChain.
4. Send the prompt to Google Gemini.
5. Generate structured movie recommendations.
6. Validate the result using Zod.
7. Return recommendations as JSON.

## 🔒 Security

- Store API keys in environment variables.
- Never expose Gemini API credentials to the frontend.
- Do not commit `.env` files.
- Validate incoming API requests.

## 👨‍💻 Author

Manoj Kunwar

GitHub: https://github.com/manoj-kunwar
