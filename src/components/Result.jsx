import React from "react";
import { motion } from "framer-motion";

export default function Result({ score, total, onRestart }) {
  const points = score * 10;
  let message = "";
  if (points <= 40) message = "Better luck next time!";
  else if (points <= 80) message = "Good job!";
  else message = "Excellent! You're a quiz master!";

  return (
    <motion.div
      className="result"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.42 }}
    >
      <div className="score">Your Score: {points} / 100</div>
      <div className="small">
        You answered <strong>{score}</strong> out of <strong>{total}</strong>{" "}
        questions correctly.
      </div>
      <div className="message">{message}</div>
      <div style={{ marginTop: 18 }}>
        <button className="btn" onClick={onRestart}>
          Restart Quiz
        </button>
      </div>
    </motion.div>
  );
}
