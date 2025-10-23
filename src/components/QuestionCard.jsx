import React from "react";
import { motion } from "framer-motion";

export default function QuestionCard({
  question,
  selectedOption,
  onSelect,
  disabled = false,
}) {
  return (
    <motion.div className="question-card" layout initial={{ borderRadius: 12 }}>
      <div className="question-text">{question.question}</div>

      <div className="options">
        {question.options.map((opt) => {
          const selected = selectedOption === opt;
          return (
            <motion.div
              key={opt}
              className={"option" + (selected ? " selected" : "")}
              onClick={() => {
                if (!disabled) onSelect(opt);
              }}
              whileTap={{ scale: disabled ? 1 : 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16 }}
            >
              {opt}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
