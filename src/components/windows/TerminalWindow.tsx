"use client";

import { useEffect, useState } from "react";

const LINES = [
  { prompt: "~", cmd: "whoami",             delay: 400  },
  { prompt: "",  cmd: "zain haseeb",        delay: 900  },
  { prompt: "~", cmd: "cat contact.txt",    delay: 1600 },
  { prompt: "",  cmd: "email:   you@example.com", delay: 2100 },
  { prompt: "",  cmd: "twitter: @YOUR_HANDLE",    delay: 2400 },
  { prompt: "",  cmd: "github:  github.com/YOUR_HANDLE", delay: 2700 },
  { prompt: "~", cmd: "echo 'open to collabs'", delay: 3400 },
  { prompt: "",  cmd: "open to collabs",    delay: 3900 },
  { prompt: "~", cmd: "_",                  delay: 4400 },
];

export function TerminalWindow() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    LINES.forEach((_, i) => {
      setTimeout(() => setVisible(i + 1), LINES[i].delay);
    });
  }, []);

  return (
    <div className="h-full bg-[#1C1C1E] p-5 font-mono text-sm text-green-400 overflow-auto">
      <div className="mb-3 text-gray-500 text-xs">zsh — 80×24</div>
      {LINES.slice(0, visible).map((line, i) => (
        <div key={i} className="leading-6">
          {line.prompt ? (
            <span>
              <span className="text-blue-400">zain</span>
              <span className="text-gray-500">@mbp </span>
              <span className="text-purple-400">{line.prompt} </span>
              <span className="text-white">% </span>
              <span className="text-green-300">{line.cmd}</span>
            </span>
          ) : (
            <span className="text-gray-300 pl-2">{line.cmd}</span>
          )}
        </div>
      ))}
    </div>
  );
}
