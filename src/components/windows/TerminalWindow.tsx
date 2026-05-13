"use client";

import { useEffect, useRef, useState, KeyboardEvent } from "react";

interface Line {
  type: "input" | "output" | "error";
  text: string;
}

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    "Available commands:",
    "  whoami       who is this guy",
    "  now          current role",
    "  history      career history",
    "  links        social links",
    "  straitegy    about StrAItegy Hub",
    "  cadence      about Cadence AI",
    "  contact      get in touch",
    "  clear        clear terminal",
  ],
  whoami: () => ["Zain Haseeb — product, strategy, AI."],
  now: () => [
    "B2B/B2G Product Marketing Manager, GM Fleet",
    "General Motors · Chicago, IL · 9+ years",
  ],
  history: () => [
    "2023–     B2B/B2G Product Marketing — GM Fleet",
    "2021–23   Business Strategy Manager — OnStar eCommerce",
    "2020–21   Manager, Electrification & Cross-Carline Tech",
    "2018–20   Ultium Platform — Future Electrified Vehicles",
    "2017–18   Global Market Research Analyst, GM",
    "2014–16   General Manager — Advanced Utility, Dubai",
    "2009–13   Co-Founder, Maiden Media Group (acquired 2013)",
    "2008–09   Consultant, Deloitte — New York",
  ],
  links: () => [
    "x:         https://x.com/StrAItegyHub",
    "substack:  https://straitegyhub.substack.com",
    "github:    https://github.com/quoxientzero",
    "linkedin:  https://linkedin.com/in/zainhaseeb",
  ],
  straitegy: () => [
    "StrAItegy Hub — newsletter for AI fluency at scale.",
    "Helping professionals go from AI-curious to AI-fluent.",
    "What actually works at Fortune 500 scale, not the hype.",
    "",
    "straitegyhub.substack.com",
  ],
  cadence: () => [
    "Cadence AI — co-founder.",
    "Cognitive tools for how people understand themselves",
    "and their teams.",
  ],
  contact: () => [
    "Best way: slide into the DMs on X @StrAItegyHub",
    "Or find me on LinkedIn: linkedin.com/in/zainhaseeb",
  ],
  education: () => [
    "MBA   — Duke University, Fuqua School of Business (2015–17)",
    "BS    — Rutgers University, Finance & Economics (2004–08)",
  ],
};

const BANNER = [
  "StrAItegy Hub Terminal v1.0",
  "Type 'help' to see available commands.",
  "",
];

export function TerminalWindow() {
  const [lines, setLines] = useState<Line[]>(
    BANNER.map((text) => ({ type: "output", text }))
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const run = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: Line[] = [{ type: "input", text: cmd }];

    if (trimmed === "clear") {
      setLines(BANNER.map((text) => ({ type: "output", text })));
      return;
    }

    if (!trimmed) {
      setLines((l) => [...l, ...newLines]);
      return;
    }

    const handler = COMMANDS[trimmed];
    if (handler) {
      handler().forEach((text) => newLines.push({ type: "output", text }));
    } else {
      newLines.push({ type: "error", text: `zsh: command not found: ${trimmed}` });
    }

    setLines((l) => [...l, ...newLines]);
    setHistory((h) => [cmd, ...h]);
    setHistIdx(-1);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : history[next] ?? "");
    }
  };

  return (
    <div
      className="h-full bg-[#0d1117] text-[13px] font-mono flex flex-col overflow-hidden cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 overflow-auto p-5 space-y-0.5">
        {lines.map((line, i) => (
          <div key={i} className="leading-5 whitespace-pre-wrap break-all">
            {line.type === "input" ? (
              <span>
                <span className="text-[#5E5CE6]">zain</span>
                <span className="text-gray-500">@straitegy</span>
                <span className="text-gray-500"> ~ % </span>
                <span className="text-white">{line.text}</span>
              </span>
            ) : line.type === "error" ? (
              <span className="text-red-400">{line.text}</span>
            ) : (
              <span className="text-[#8b949e]">{line.text}</span>
            )}
          </div>
        ))}

        {/* Active prompt */}
        <div className="flex items-center leading-5 mt-1">
          <span className="text-[#5E5CE6]">zain</span>
          <span className="text-gray-500">@straitegy</span>
          <span className="text-gray-500"> ~ % </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            className="flex-1 bg-transparent text-white outline-none caret-[#5E5CE6] min-w-0"
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
