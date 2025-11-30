import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [topic, setTopic] = useState("REST API");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modelAnswer, setModelAnswer] = useState("");

  const startSession = async () => {
    if (loading) return;
    setLoading(true);
    setFeedback([]);
    setModelAnswer("");
    setQuestion("");
    setAnswer("");

    try {
      const res = await axios.post("http://localhost:8000/start", { topic });
      setQuestion(res.data.question);
    } catch (err) {
      console.error(err);
      setFeedback(["Something went wrong while fetching the question. Please try again."]);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim() || loading) return;
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/answer", {
        topic,
        question,
        answer,
      });

      setFeedback(res.data.feedback || []);
      setModelAnswer(res.data.model_answer || "");
    } catch (err) {
      console.error(err);
      setFeedback(["Something went wrong while evaluating your answer. Please try again."]);
      setModelAnswer("");
    } finally {
      setLoading(false);
    }
  };

  const topics = ["REST API", "SQL", "React", "DSA", "System Design"];

  return (
    <div className="app-root">
      <div className="app-card">
        <header className="app-header">
          <h1>Let&apos;s test your knowledge</h1>
          <p className="app-subtitle">
            Pick a topic, face a question, and get instant feedback powered by AI.
          </p>
        </header>

        <section className="section">
          <label className="label">Pick a topic</label>
          <div className="topic-list">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                className={`topic-chip ${topic === t ? "topic-chip--active" : ""}`}
                onClick={() => setTopic(t)}
                disabled={loading}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        <section className="section">
          <button
            type="button"
            className="primary-btn"
            onClick={startSession}
            disabled={loading}
          >
            {loading && !question ? "Thinking..." : "Shoot the question!"}
          </button>
        </section>

        {question && (
          <section className="section question-section">
            <div className="question-header">
              <h3>Question</h3>
              <span className="topic-pill">{topic}</span>
            </div>
            <p className="question-text">{question}</p>

            <label className="label" htmlFor="answer">
              Your answer
            </label>
            <textarea
              id="answer"
              rows={5}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write your answer here. Imagine you're explaining to a peer."
              className="textarea"
            />

            <div className="actions-row">
              <button
                type="button"
                className="secondary-btn"
                onClick={submitAnswer}
                disabled={loading || !answer.trim()}
              >
                {loading ? "Evaluating..." : "Submit Answer"}
              </button>
            </div>
          </section>
        )}

        {feedback.length > 0 && (
          <section className="section feedback-section">
            <h3>Feedback</h3>
            <ul className="feedback-list">
              {feedback.map((f, i) => (
                <li key={i} className="feedback-item">
                  {f}
                </li>
              ))}
            </ul>

            {modelAnswer && (
              <>
                <h3 className="model-answer-title">Correct Answer</h3>
                <pre className="model-answer">{modelAnswer}</pre>
              </>
            )}
          </section>
        )}

        {loading && !question && (
          <p className="loading-text">Talking to your tiny panel... 👀</p>
        )}
      </div>
    </div>
  );
}

export default App;
