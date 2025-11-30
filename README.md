# Test Your Knowledge 🧠

An AI-powered quiz app that tests your technical knowledge. Pick a topic, get a question, and receive instant feedback with model answers.

## ✨ Features

- **5 Topics**: REST API, SQL, React, DSA, System Design
- **AI Questions**: Generated using Ollama's LLaMA 3.2
- **Smart Feedback**: Detailed evaluation with improvement suggestions
- **Model Answers**: See the correct/ideal responses
- **Modern UI**: Clean React interface with dark theme

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+
- [Ollama](https://ollama.ai) with LLaMA 3.2: `ollama pull llama3.2`

### Backend Setup
```bash
cd backend
pip install fastapi uvicorn langchain-community langchain-core pydantic
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
cd frontend/quiz
npm install
npm run dev
```

Visit `http://localhost:5173` to start testing your knowledge!

## 🏗️ Tech Stack

**Frontend**: React 19, TypeScript, Vite, Axios  
**Backend**: FastAPI, LangChain, Ollama  
**AI Model**: LLaMA 3.2 (local)

## 🎯 How It Works

1. Select a topic from the available options
2. Click "Shoot the question!" for an AI-generated question  
3. Write your answer in the text area
4. Get instant feedback and compare with the model answer

## 📁 Project Structure

```
├── backend/
│   ├── main.py          # FastAPI server
│   ├── models.py        # Pydantic models
│   └── graph.py         # AI logic
└── frontend/quiz/
    ├── src/
    │   ├── App.tsx      # Main React component
    │   └── App.css      # Styling
    └── package.json
```

## 🔧 API Endpoints

- `POST /start` - Generate question for topic
- `POST /answer` - Evaluate answer and get feedback

## 🚦 Troubleshooting

- Ensure Ollama is running and LLaMA 3.2 is installed
- Check CORS if frontend can't reach backend
- Verify ports: backend on 8000, frontend on 5173