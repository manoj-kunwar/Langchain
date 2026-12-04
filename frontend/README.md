
# 🎬 CineMatch AI - Frontend

The frontend of CineMatch AI is developed using Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.

It provides a modern cinematic interface where users can discover movies through AI-powered personalized recommendations.

## 🚀 Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React

## ✨ Features

- Modern dark cinematic interface
- Responsive design
- Personalized movie recommendation form
- Genre selection
- Mood selection
- Custom movie search prompts
- Configurable recommendation count
- Movie recommendation cards
- AI-generated recommendation explanations
- Backend API integration
- Loading and error states

## 📁 Folder Structure
frontend/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── navbar.tsx
│   ├── movie-form.tsx
│   ├── movie-card.tsx
│   ├── movie-results.tsx
│   └── ui/
│
├── lib/
│   └── api.ts
│
├── types/
│   └── movie.ts
│
├── public/
├── .env.local
├── package.json
└── README.md


## ⚙️ Installation

### 1. Clone Repository
git clone https://github.com/manoj-kunwar/Langchain.git
cd Langchain/frontend


### 2. Install Dependencies
npm install


### 3. Configure Environment Variables

Create `.env.local`:
NEXT_PUBLIC_API_URL=http://localhost:8000


### 4. Run Development Server
npm run dev


Open your browser:
http://localhost:3000

## 🔗 Backend Integration

The frontend communicates with the Express backend.

API Base URL:
http://localhost:8000


Recommendation endpoint:
POST /api/recommed


Example request:
json
{
  "userPrompt": "Suggest action movies for an exciting night",
  "genre": "Action",
  "mood": "Excited",
  "count": 3
}

## 🎨 UI Design

CineMatch AI uses a cinematic dark-themed design with:

- Clean typography
- Dark backgrounds
- Violet accent colors
- Responsive layouts
- Reusable shadcn/ui components
- Accessible interactive controls

## 🏗️ Build for Production

npm run build


Start production server:
npm run start


## 👨‍💻 Author

Manoj Kunwar

GitHub: https://github.com/manoj-kunwar
