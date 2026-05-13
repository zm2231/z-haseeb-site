"use client";

export function AboutWindow() {
  return (
    <div className="p-8 h-full overflow-auto bg-white dark:bg-[#1E1E1E] text-gray-900 dark:text-gray-100">
      <div className="max-w-lg mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-7">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5E5CE6] to-[#BF5AF2] flex items-center justify-center text-white text-2xl font-bold shadow-lg shrink-0">
            Z
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Zain Haseeb</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Chicago, IL</p>
          </div>
        </div>

        {/* Bio paragraphs */}
        <div className="space-y-4 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
          <p>
            I&apos;ve spent 9 years at General Motors. Started in global market research, worked through
            the Ultium platform buildout, led electrification strategy, ran OnStar eCommerce, and now
            I&apos;m on the Fleet side doing B2B/B2G product marketing. A lot of acronyms; one through-line:
            I&apos;ve been in most of the rooms where the decisions get made.
          </p>

          <p>
            Along the way I kept noticing the same gap. Smart people, big organizations, and almost nobody
            knew how to use AI in a way that held up past the demo. So I started{" "}
            <a
              href="https://straitegyhub.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#5E5CE6] hover:underline"
            >
              StrAItegy Hub
            </a>
            : a newsletter for professionals who want AI to work at Fortune 500 scale, not just in the
            pitch deck.
          </p>

          <p>
            I also co-founded <strong>Cadence AI</strong>. We&apos;re building tools for how people
            understand themselves and their teams.
          </p>

          <p className="text-gray-500 dark:text-gray-400">
            Before GM: Deloitte in New York, built and sold a marketing agency out of Philadelphia,
            ran a business unit in Dubai. Duke Fuqua MBA. Rutgers BS in Finance and Economics.
          </p>
        </div>

        {/* Quick facts */}
        <div className="grid grid-cols-2 gap-3 mt-7 text-sm">
          {[
            { label: "Currently",  value: "GM Fleet · Product Marketing" },
            { label: "Newsletter", value: "StrAItegy Hub"                },
            { label: "Venture",    value: "Cadence AI (co-founder)"      },
            { label: "Education",  value: "Duke Fuqua · Rutgers"         },
          ].map(({ label, value }) => (
            <div key={label} className="bg-gray-50 dark:bg-[#2D2D2D] rounded-xl p-3">
              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1">{label}</div>
              <div className="font-medium text-gray-800 dark:text-gray-200">{value}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
