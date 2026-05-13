"use client";

import { FileText, ChevronRight } from "lucide-react";

// Placeholder posts — replace with real MDX loading later
const POSTS = [
  { slug: "hello-world",       title: "Hello World",                  date: "2026-05-13", excerpt: "The first post. An introduction to this corner of the internet." },
  { slug: "on-building",       title: "On Building Things",           date: "2026-05-10", excerpt: "What it actually feels like to ship something you care about."   },
  { slug: "ai-and-cognition",  title: "AI and Human Cognition",       date: "2026-05-01", excerpt: "How large language models change the way we think about thinking." },
];

export function WritingWindow() {
  return (
    <div className="h-full overflow-auto bg-white dark:bg-[#1E1E1E]">
      <div className="p-6">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
          Writing
        </h2>
        <div className="space-y-1">
          {POSTS.map((post) => (
            <button
              key={post.slug}
              className="w-full text-left p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-[#2D2D2D] transition-colors group flex items-start gap-3"
            >
              <FileText className="w-4 h-4 mt-0.5 text-gray-400 shrink-0" strokeWidth={1.5} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-gray-900 dark:text-gray-100 truncate">{post.title}</span>
                  <span className="text-xs text-gray-400 shrink-0">{post.date}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{post.excerpt}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
