import React, { useEffect, useState, useCallback, useRef } from "react";
import QuestionCard from "./QuestionCard";
import ProgressBar from "./ProgressBar";
import Timer from "./Timer";
import Result from "./Result";
import { motion, AnimatePresence } from "framer-motion";

export default function Quiz({ questions }) {
  const total = questions.length;
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const scoredRef = useRef(false);

  // reset timer when current changes
  useEffect(() => {
    setTimeLeft(15);
    setSelectedOption(null);
    setLocked(false);
    scoredRef.current = false;
  }, [current]);

  const handleNext = useCallback(() => {
    const q = questions[current];
    if (!scoredRef.current) {
      if (selectedOption && selectedOption === q.answer) {
        setScore((s) => s + 1);
      }
      scoredRef.current = true;
    }

    if (current + 1 < total) {
      setCurrent((c) => c + 1);
    } else {
      setShowResult(true);
    }
  }, [current, questions, selectedOption, total]);

  // handle timer tick
  useEffect(() => {
    if (showResult) return;
    if (timeLeft <= 0) {
      setLocked(true);
      const auto = setTimeout(() => handleNext(), 800);
      return () => clearTimeout(auto);
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, showResult, handleNext]);

  const handleSelect = (option) => {
    if (locked) return;
    setSelectedOption(option);
    setLocked(true);
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    setTimeLeft(15);
  };

  return (
    <div className="quiz-area">
      <ProgressBar current={current} total={total} />

      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Timer timeLeft={timeLeft} />
        <div className="muted">
          Question {current + 1} / {total}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.36 }}
          >
            <QuestionCard
              question={questions[current]}
              selectedOption={selectedOption}
              onSelect={handleSelect}
              disabled={locked}
            />

            <div className="controls">
              <button
                className="btn secondary"
                onClick={() => {
                  if (current > 0) setCurrent((c) => c - 1);
                }}
              >
                Previous
              </button>

              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <button className="btn" onClick={handleNext}>
                  {current + 1 === total ? "Finish" : "Next"}
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Result score={score} total={total} onRestart={handleRestart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
