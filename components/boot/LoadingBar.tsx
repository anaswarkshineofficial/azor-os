"use client";

import { useEffect, useState } from "react";

interface Props {
  label: string;
  duration?: number;
  onComplete?: () => void;
}

export default function LoadingBar({
  label,
  duration = 900,
  onComplete,
}: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const timer = setInterval(() => {
      value += 2;

      if (value >= 100) {
        value = 100;
        clearInterval(timer);

        setTimeout(() => {
          onComplete?.();
        }, 200);
      }

      setProgress(value);
    }, duration / 50);

    return () => clearInterval(timer);
  }, []);

  const filled = Math.floor(progress / 5);
  const empty = 20 - filled;

  return (
    <div className="mb-6">
      <div className="green">{label}</div>

      <div className="green">
        {"█".repeat(filled)}
        {"░".repeat(empty)} {progress}%
      </div>
    </div>
  );
}