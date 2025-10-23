import React from "react";

export default function ProgressBar({ current, total }) {
  // progress should reflect completed questions: (currentIndex + 1) / total
  const percent = total > 0 ? Math.round(((current + 1) / total) * 100) : 0;
  const capped = Math.min(Math.max(percent, 0), 100);
  return (
    <div className="progress-wrap" aria-hidden>
      <div className="progress-fill" style={{ width: `${capped}%` }} />
    </div>
  );
}
