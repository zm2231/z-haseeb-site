"use client";

export function AboutWindow() {
  return (
    <div className="p-8 h-full overflow-auto bg-white dark:bg-[#1E1E1E] text-gray-900 dark:text-gray-100">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
            Z
          </div>
          <div>
            <h1 className="text-2xl font-bold">Zain Haseeb</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Builder · Thinker · Writer</p>
          </div>
        </div>

        <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300 mb-4">
          Hey — I&apos;m Zain. I build things at the intersection of AI and human experience.
          Currently working on <strong>Cadence AI</strong>, where we&apos;re rethinking how people
          understand themselves and their teams.
        </p>

        <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300 mb-6">
          I write about technology, products, and the ideas that keep me up at night.
        </p>

        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            { label: "Based in",   value: "San Francisco" },
            { label: "Currently",  value: "Cadence AI"    },
            { label: "Interests",  value: "AI, cognition, design" },
            { label: "Reading",    value: "Ask me"        },
          ].map(({ label, value }) => (
            <div key={label} className="bg-gray-50 dark:bg-[#2D2D2D] rounded-xl p-3">
              <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">{label}</div>
              <div className="font-medium">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
