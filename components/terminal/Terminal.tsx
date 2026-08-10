"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import "@/styles/terminal.css";
import { commands } from "./commands";

type Line =
  | {
      type: "input" | "output";
      text: string;
    }
  | {
      type: "directory";
      name: string;
    };

const directories = [
  "about/",
  "skills/",
  "projects/",
  "social/",
  "contact/",
];

export default function Terminal() {
  const [history, setHistory] = useState<Line[]>([]);
  const [input, setInput] = useState("");

  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function focusTerminal() {
    inputRef.current?.focus();
  }

  function addOutput(lines: Line[]) {
    setHistory((prev) => [...prev, ...lines]);
  }

  function execute(command: string) {
    const rawCommand = command.trim();
    const cmd = rawCommand.toLowerCase();

    if (!cmd) return;

    const output: Line[] = [];

    setCommandHistory((prev) => {
      const updated = [...prev, rawCommand];

      return updated.slice(-50);
    });

    setHistoryIndex(-1);

    output.push({
      type: "input",
      text: `user@azor:~$ ${rawCommand}`,
    });

    /* =====================================================
       CLEAR
    ===================================================== */

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    /* =====================================================
       PWD
    ===================================================== */

    if (cmd === "pwd") {
      output.push({
        type: "output",
        text: "/home/user",
      });

      addOutput(output);
      return;
    }

    /* =====================================================
       LS
    ===================================================== */

    if (cmd === "ls") {
      output.push({
        type: "output",
        text: "",
      });

      directories.forEach((directory) => {
        output.push({
          type: "directory",
          name: directory,
        });
      });

      output.push({
        type: "output",
        text: "",
      });

      addOutput(output);
      return;
    }

    /* =====================================================
       CAT
    ===================================================== */

    if (cmd.startsWith("cat ")) {
      const file = cmd.slice(4).trim();

      const result = commands[file];

      if (result) {
        result.forEach((line) => {
          output.push({
            type: "output",
            text: line,
          });
        });
      } else {
        output.push({
          type: "output",
          text: `cat: ${file}: No such file or directory`,
        });
      }

      addOutput(output);
      return;
    }

    /* =====================================================
       NORMAL COMMAND
    ===================================================== */

    const result = commands[cmd];

    if (result) {
      result.forEach((line) => {
        output.push({
          type: "output",
          text: line,
        });
      });
    } else {
      output.push({
        type: "output",
        text: `${rawCommand}: command not found`,
      });

      output.push({
        type: "output",
        text: "Type 'help' to view available commands.",
      });
    }

    addOutput(output);
  }

  /* =======================================================
     KEYBOARD HANDLER
  ======================================================= */

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    /* ENTER */

    if (e.key === "Enter") {
      execute(input);
      setInput("");
      return;
    }

    /* UP */

    if (e.key === "ArrowUp") {
      e.preventDefault();

      if (commandHistory.length === 0) return;

      const newIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex]);

      return;
    }

    /* DOWN */

    if (e.key === "ArrowDown") {
      e.preventDefault();

      if (commandHistory.length === 0) return;

      if (historyIndex === -1) return;

      const newIndex = historyIndex + 1;

      if (newIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }

      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex]);
    }
  }

  return (
    <main
      className="terminal terminal-enter"
      onClick={focusTerminal}
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <header className="terminal-header">
        <div className="green terminal-title">
          AzorOS [Version 1.0.0]
        </div>

        <div className="terminal-copyright">
          (c) 2026 Anaswar K Shine. All rights reserved.
        </div>

        <div className="terminal-info">
          Type <span className="white">help</span> for
          available commands.
        </div>

        <div className="terminal-info">
          Type <span className="white">clear</span> to clear
          the terminal.
        </div>
      </header>

      {/* =================================================
          TERMINAL HISTORY
      ================================================= */}

      <section className="terminal-history">
        {history.map((line, index) => {
          if (line.type === "directory") {
            return (
              <div
                key={index}
                className="directory-line fade"
              >
                <span className="permissions">
                  drwxr-xr-x
                </span>

                <span className="directory-name">
                  {"   "}
                  {line.name}
                </span>
              </div>
            );
          }

          return (
            <div
              key={index}
              className={`terminal-line fade ${
                line.type === "input"
                  ? "cyan"
                  : "green"
              }`}
            >
              {line.text}
            </div>
          );
        })}
      </section>

      {/* =================================================
          PROMPT
      ================================================= */}

      <div className="prompt">
        <span className="cyan">
          user@azor
        </span>

        <span className="green">
          :~$
        </span>

        <div className="terminal-input">
          <span className="green terminal-input-text">
            {input}
          </span>

          <span className="cursor" />

          <input
            ref={inputRef}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setHistoryIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
            className="hidden-input"
          />
        </div>
      </div>
    </main>
  );
}