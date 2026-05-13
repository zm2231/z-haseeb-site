"use client";

import { ExternalLink } from "lucide-react";

const POSTS = [
  {
    title: "The AI Proficiency Ladder: Model Literacy",
    subtitle: "Part 2 of a 10-part series on building real AI skills, one level at a time.",
    date: "Mar 2026",
    url: "https://straitegyhub.substack.com/p/the-ai-proficiency-ladder-model-literacy",
  },
  {
    title: "The AI Proficiency Ladder: Prompting That Actually Works",
    subtitle: "Part 1 of a 10-part series on building real AI skills, one level at a time.",
    date: "Feb 2026",
    url: "https://straitegyhub.substack.com/p/the-ai-proficiency-ladder-prompting",
  },
  {
    title: "'Use AI More' Is Not a Goal",
    subtitle: "A formula for turning vague AI mandates into goals your manager can actually evaluate.",
    date: "Jan 2026",
    url: "https://straitegyhub.substack.com/p/set-ai-goals",
  },
  {
    title: "The Dumbest Guy in the Room (On Purpose)",
    subtitle: "Everyone's talking about agency. They're missing half the equation.",
    date: "Jan 2026",
    url: "https://straitegyhub.substack.com/p/the-dumbest-guy-in-the-room-on-purpose",
  },
  {
    title: "What the NBA's Three-Point Revolution Teaches Us About AI Adoption",
    subtitle: "Why the best teams are taking more shots, not better ones.",
    date: "Jan 2026",
    url: "https://straitegyhub.substack.com/p/surface-area-strategy",
  },
  {
    title: "The Exponential Blindspot",
    subtitle: "Why smart professionals are systematically underestimating AI.",
    date: "Dec 2025",
    url: "https://straitegyhub.substack.com/p/the-exponential-blindspot",
  },
  {
    title: "The Old Rules Are Dead",
    subtitle: "How exponential change is inverting professional value hierarchies.",
    date: "Aug 2025",
    url: "https://straitegyhub.substack.com/p/ai-time-allocation-expertise-trap",
  },
  {
    title: "Your Loom Moment: Why Most Professionals Are Missing the AI Revolution",
    subtitle: "We're living through the greatest workplace revolution since the industrial age.",
    date: "Aug 2025",
    url: "https://straitegyhub.substack.com/p/ai-revolution",
  },
  {
    title: "The AI Expectation Gap: You're Not Behind, You're Just Missing a Map",
    subtitle: "The missing roadmap from AI chaos to strategic advantage.",
    date: "Jul 2025",
    url: "https://straitegyhub.substack.com/p/the-ai-expectation-gap",
  },
  {
    title: "The AI Fluency Gap That's Creating Career Winners and Losers",
    subtitle: "AI fluency is the new dividing line.",
    date: "Jun 2025",
    url: "https://straitegyhub.substack.com/p/the-ai-fluency-gap",
  },
  {
    title: "When Smart People Hit Stubborn Problems",
    subtitle: "The AI framework that cuts through the fog in 10 minutes.",
    date: "Jun 2025",
    url: "https://straitegyhub.substack.com/p/ai-framework-solving-stubborn-business-problems",
  },
  {
    title: "Your AI Writing Sounds Like a Robot (Here's How to Fix It)",
    subtitle: "A step-by-step guide to training AI on your actual communication style.",
    date: "Jun 2025",
    url: "https://straitegyhub.substack.com/p/fix-robotic-ai-writing",
  },
];

export function WritingWindow() {
  return (
    <div className="h-full overflow-auto bg-white dark:bg-[#1E1E1E]">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#1E1E1E]/80 backdrop-blur-md border-b border-gray-100 dark:border-[#38383A] px-6 py-4 flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-gray-400">Writing</div>
          <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-0.5">StrAItegy Hub</div>
        </div>
        <a
          href="https://straitegyhub.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-[#5E5CE6] hover:underline font-medium"
        >
          View all <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Posts */}
      <div className="px-4 py-3">
        {POSTS.map((post) => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-[#2D2D2D] transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <span className="font-medium text-gray-900 dark:text-gray-100 leading-snug group-hover:text-[#5E5CE6] transition-colors">
                  {post.title}
                </span>
                <span className="text-xs text-gray-400 shrink-0 mt-0.5 tabular-nums">{post.date}</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed line-clamp-1">
                {post.subtitle}
              </p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
