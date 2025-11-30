from pydantic import BaseModel


class StartRequest(BaseModel):
    topic: str


class AnswerRequest(BaseModel):
    topic: str
    question: str
    answer: str
