import React, { useEffect, useState } from "react";
import Quiz from "./components/Quiz";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/questions.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load questions.json");
        return res.json();
      })
      .then((data) => {
        setQuestions(data.questions || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app-root">
      <div className="card center-card">
        <h1 className="title">React Quiz App</h1>

        {loading && <p className="muted">Loading questions…</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && questions.length > 0 && (
          <Quiz questions={questions} />
        )}
        {!loading && !error && questions.length === 0 && (
          <p className="muted">No questions found.</p>
        )}
      </div>
    </div>
  );
}
