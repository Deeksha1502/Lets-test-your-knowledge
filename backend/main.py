from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from models import StartRequest, AnswerRequest
from graph import generate_question, evaluate_answer

app = FastAPI()

# For development: allow all origins so React can call it
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"status": "ok", "message": "Tech coach backend running"}


@app.post("/start")
async def start(req: StartRequest):
    """
    Start a session: user picks a topic, we return one question.
    """
    question = generate_question(req.topic)
    return {"question": question}


@app.post("/answer")
async def answer(req: AnswerRequest):
    result = evaluate_answer(req.question, req.answer)
    return result