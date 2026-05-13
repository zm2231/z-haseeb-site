"use client";

import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";

const PROJECTS = [
  {
    name:    "Cadence AI",
    desc:    "Cognitive fingerprinting and team intelligence platform.",
    tags:    ["AI", "SaaS", "TypeScript"],
    url:     "https://cadence.ai",
    github:  null,
  },
  {
    name:    "Project Two",
    desc:    "A short description of what this project does and why it matters.",
    tags:    ["Next.js", "Open Source"],
    url:     null,
    github:  "https://github.com/YOUR_HANDLE/project-two",
  },
  {
    name:    "Project Three",
    desc:    "Another project worth sharing with the world.",
    tags:    ["Python", "ML"],
    url:     null,
    github:  null,
  },
];

export function ProjectsWindow() {
  return (
    <div className="h-full overflow-auto bg-white dark:bg-[#1E1E1E] p-6">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Projects</h2>
      <div className="space-y-3">
        {PROJECTS.map((p) => (
          <div
            key={p.name}
            className="p-4 rounded-xl border border-gray-100 dark:border-[#38383A] hover:border-gray-200 dark:hover:border-[#48484A] transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{p.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-[#2D2D2D] text-gray-500 dark:text-gray-400 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[#2D2D2D] transition-colors" aria-label="GitHub">
                    <GitHubIcon className="w-4 h-4 text-gray-500" />
                  </a>
                )}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[#2D2D2D] transition-colors" aria-label="Visit">
                    <ExternalLink className="w-4 h-4 text-gray-500" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
