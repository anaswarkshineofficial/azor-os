"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import "@/styles/terminal.css";
import { commandHelp, portfolioCommands } from "./commands";
import { filesystem, type FileSystemNode } from "./filesystem";

type Line =
  | { type: "input" | "output"; text: string }
  | { type: "directory"; name: string };

const HOME = ["home", "user"];

function normalizePath(path: string[], target: string): string[] {
  const parts = target.startsWith("/") ? [] : [...path];
  for (const part of target.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") parts.pop();
    else parts.push(part);
  }
  return parts;
}

function getNode(path: string[]): FileSystemNode | undefined {
  let node: FileSystemNode | undefined = filesystem;
  for (const part of path) {
    if (node?.type !== "directory") return undefined;
    node = node.children?.[part];
  }
  return node;
}

function pathLabel(path: string[]) {
  if (path.length === 0) return "/";
  if (path.join("/") === HOME.join("/")) return "~";
  return `/${path.join("/")}`;
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState<string[]>(HOME);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => historyEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }), [lines]);

  function print(output: Line[]) {
    setLines((previous) => [...previous, ...output]);
  }

  function execute(raw: string) {
    const value = raw.trim();
    if (!value) return;
    const [command, ...args] = value.split(/\s+/);
    const cmd = command.toLowerCase();
    const argument = args.join(" ");
    const output: Line[] = [{ type: "input", text: `user@azor:${pathLabel(cwd)}$ ${value}` }];

    setCommandHistory((previous) => [...previous, value].slice(-100));
    setHistoryIndex(-1);

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    if (cmd === "help") {
      output.push(...commandHelp.map((text) => ({ type: "output" as const, text })));
    } else if (cmd === "pwd") {
      output.push({ type: "output", text: `/${cwd.join("/")}` });
    } else if (cmd === "whoami") {
      output.push(...portfolioCommands.whoami.map((text) => ({ type: "output" as const, text })));
    } else if (cmd === "ls") {
      const target = argument ? normalizePath(cwd, argument) : cwd;
      const node = getNode(target);
      if (!node) output.push({ type: "output", text: `ls: cannot access '${argument}': No such file or directory` });
      else if (node.type === "file") output.push({ type: "output", text: target[target.length - 1] ?? "file" });
      else {
        const entries = Object.entries(node.children ?? {}).sort(([a, av], [b, bv]) => {
          if (av.type !== bv.type) return av.type === "directory" ? -1 : 1;
          return a.localeCompare(b);
        });
        if (!entries.length) output.push({ type: "output", text: "(empty directory)" });
        entries.forEach(([name, child]) => output.push(child.type === "directory"
          ? { type: "directory", name: `${name}/` }
          : { type: "output", text: name }));
      }
    } else if (cmd === "cd") {
      const destination = argument || "~";
      const target = destination === "~" ? HOME : normalizePath(cwd, destination);
      const node = getNode(target);
      if (node?.type === "directory") setCwd(target);
      else output.push({ type: "output", text: `cd: ${destination}: No such directory` });
    } else if (cmd === "cat") {
      if (!argument) output.push({ type: "output", text: "cat: missing file operand" });
      else {
        const target = normalizePath(cwd, argument);
        const node = getNode(target);
        if (node?.type === "file") node.content?.forEach((text) => output.push({ type: "output", text }));
        else if (portfolioCommands[argument.toLowerCase()]) portfolioCommands[argument.toLowerCase()].forEach((text) => output.push({ type: "output", text }));
        else output.push({ type: "output", text: `cat: ${argument}: No such file or directory` });
      }
    } else if (cmd === "history") {
      commandHistory.forEach((entry, index) => output.push({ type: "output", text: `${String(index + 1).padStart(3, " ")}  ${entry}` }));
      output.push({ type: "output", text: `${String(commandHistory.length + 1).padStart(3, " ")}  ${value}` });
    } else if (cmd === "echo") {
      output.push({ type: "output", text: argument });
    } else if (cmd === "date") {
      output.push({ type: "output", text: new Date().toString() });
    } else if (cmd === "neofetch") {
      output.push(...[
        "",
        "          ▄████████▄       AZOR OS",
        "        ▄██▀      ▀██▄     ─────────────────────",
        "       ██▀  ▄██▄    ▀██    OS       AzorOS v1.1",
        "       ██  ██████    ██    Host     Web Browser",
        "       ██▄  ▀██▀    ▄██    User     Anaswar K Shine",
        "        ▀██▄▄▄▄▄▄▄██▀     Shell    AZOR Terminal",
        "          ▀████████▀       Theme    Neon Terminal",
        "                           Status   ONLINE",
        "",
      ].map((text) => ({ type: "output" as const, text })));
    } else if (portfolioCommands[cmd]) {
      portfolioCommands[cmd].forEach((text) => output.push({ type: "output", text }));
    } else {
      output.push({ type: "output", text: `${command}: command not found` });
      output.push({ type: "output", text: "Type 'help' to view available commands." });
    }

    print(output);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      execute(input);
      setInput("");
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!commandHistory.length) return;
      const next = historyIndex < 0 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(commandHistory[next]);
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex < 0) return;
      const next = historyIndex + 1;
      if (next >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(commandHistory[next]);
      }
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const candidates = ["help", "whoami", "pwd", "ls", "cd", "cat", "clear", "history", "date", "echo", "neofetch", ...Object.keys(portfolioCommands)];
      const match = candidates.find((candidate) => candidate.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  }

  return (
    <main className="terminal terminal-enter" onClick={() => inputRef.current?.focus()}>
      <header className="terminal-header">
        <div className="green terminal-title">AzorOS [Version 1.1.0]</div>
        <div className="terminal-copyright">(c) 2026 Anaswar K Shine. All rights reserved.</div>
        <div className="terminal-info">Type <span className="white">help</span> for available commands.</div>
        <div className="terminal-info">Type <span className="white">clear</span> to clear the terminal.</div>
      </header>

      <section className="terminal-history" aria-live="polite">
        {lines.map((line, index) => line.type === "directory" ? (
          <div key={index} className="directory-line fade">
            <span className="permissions">drwxr-xr-x</span>
            <span className="directory-name">   {line.name}</span>
          </div>
        ) : (
          <div key={index} className={`terminal-line fade ${line.type === "input" ? "cyan" : "green"}`}>{line.text || "\u00a0"}</div>
        ))}
        <div ref={historyEndRef} />
      </section>

      <div className="prompt">
        <span className="cyan">user@azor</span>
        <span className="green">:{pathLabel(cwd)}$</span>
        <div className="terminal-input">
          <span className="green terminal-input-text">{input}</span>
          <span className="cursor" />
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => { setInput(event.target.value); setHistoryIndex(-1); }}
            onKeyDown={handleKeyDown}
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
