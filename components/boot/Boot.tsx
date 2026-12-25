"use client";

import { useEffect, useState } from "react";

interface BootProps {
  onComplete: () => void;
}

const steps = [
  "Booting AzorOS v1.1...",
  "Checking system integrity...",
  "Loading Kernel...",
  "Initializing Modules...",
  "Loading Portfolio...",
  "Connecting Services...",
  "Starting Terminal...",
];

export default function Boot({ onComplete }: BootProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [finishing, setFinishing] = useState(false);

  useEffect(() => {
    let lineIndex = 0;

    /* =====================================================
       BOOT MESSAGES
    ===================================================== */

    const lineTimer = setInterval(() => {
      if (lineIndex < steps.length) {
        setVisibleLines((prev) => [
          ...prev,
          steps[lineIndex],
        ]);

        lineIndex++;
      }
    }, 160);

    /* =====================================================
       SINGLE PROGRESS BAR
    ===================================================== */

    const progressTimer = setInterval(() => {
      setProgress((previous) => {
        const next = previous + 4;

        if (next >= 100) {
          clearInterval(progressTimer);
          return 100;
        }

        return next;
      });
    }, 55);

    /* =====================================================
       FINISH
    ===================================================== */

    const finishTimer = setTimeout(() => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);

      setProgress(100);

      setTimeout(() => {
        setFinishing(true);

        setTimeout(() => {
          onComplete();
        }, 650);
      }, 250);
    }, 2300);

    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <main
      className={`terminal boot-screen ${
        finishing ? "boot-fade-out" : ""
      }`}
    >
      <div className="green terminal-title">
        AzorOS [Version 1.1.0]
      </div>

      <div className="boot-subtitle">
        System initialization
      </div>

      <div className="boot-log">
        {visibleLines.map((line, index) => (
          <div
            key={index}
            className="green boot-line"
          >
            <span className="boot-prefix">
              [{String(index + 1).padStart(2, "0")}]
            </span>

            {line}
          </div>
        ))}
      </div>

      {/* ONE SINGLE LOADING BAR */}

      <div className="boot-progress">
        <div className="boot-bar">
          <div
            className="boot-bar-fill"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <span className="green boot-percent">
          {progress}%
        </span>
      </div>

      {finishing && (
        <div className="boot-ready">
          <span className="green">
            System initialization complete.
          </span>

          <span className="boot-ready-separator">
            →
          </span>

          <span className="green">
            Launching AzorOS...
          </span>
        </div>
      )}
    </main>
  );
}