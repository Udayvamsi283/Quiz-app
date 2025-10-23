import React from "react";

export default function Timer({ timeLeft = 15 }) {
  const style = {
    color: timeLeft <= 5 ? "#dc2626" : "var(--text-dark)",
  };

  return (
    <div className="timer" style={style} aria-live="polite">
      ⏱ {timeLeft}s
    </div>
  );
}
