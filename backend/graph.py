from langchain_community.chat_models import ChatOllama
from langchain_core.prompts import ChatPromptTemplate
import json

# Use local Ollama model (make sure: ollama pull llama3.2, and Ollama app is running)
llm = ChatOllama(model="llama3.2")

# ---------- QUESTION GENERATION ----------

question_prompt = ChatPromptTemplate.from_template(
    """
You are an tech coach for junior software developers.

Given a topic, ask exactly ONE clear, concise question about that topic.

Topic: {topic}

Rules:
- Do NOT include the answer.
- No bullet points.
- Just the question sentence.
- Keep it under 40 words.
"""
)


def generate_question(topic: str) -> str:
    """Generate a single question for the given topic."""
    messages = question_prompt.format_messages(topic=topic)
    resp = llm.invoke(messages)
    return resp.content.strip()


# ---------- ANSWER EVALUATION WITH SEPARATE FEEDBACK + MODEL ANSWER ----------

feedback_prompt = ChatPromptTemplate.from_template(
    """
You are an experienced senior engineer.

Evaluate the candidate's answer to the question.

Question:
{question}

Candidate Answer:
{answer}

Return your response EXACTLY in this JSON format (valid JSON):

{{
  "feedback": [
    "short bullet feedback 1",
    "short bullet feedback 2",
    "short bullet feedback 3"
  ],
  "model_answer": "Your ideal, correct answer here in 4-8 lines."
}}

Rules:
- IMPORTANT: Output ONLY the JSON. No extra text.
- "feedback" must be a JSON array of short strings.
- "model_answer" must be a single string.
"""
)


def evaluate_answer(question: str, answer: str) -> dict:
    """
    Evaluate candidate's answer and return:
    {
      "feedback": [list of strings],
      "model_answer": "string"
    }
    """
    messages = feedback_prompt.format_messages(question=question, answer=answer)
    resp = llm.invoke(messages)
    raw = resp.content.strip()

    try:
        data = json.loads(raw)
        feedback = data.get("feedback", [])
        model_answer = data.get("model_answer", "")

        # Ensure proper types
        if not isinstance(feedback, list):
            feedback = [str(feedback)]
        feedback = [str(f) for f in feedback]

        if not isinstance(model_answer, str):
            model_answer = str(model_answer)

        return {
            "feedback": feedback,
            "model_answer": model_answer,
        }
    except json.JSONDecodeError:
        # Fallback if model doesn't follow JSON perfectly
        return {
            "feedback": [
                "Could not parse structured feedback JSON from the model.",
                f"Raw model output was: {raw}",
            ],
            "model_answer": "",
        }
