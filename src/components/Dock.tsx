"use client";

import { Mail } from "lucide-react";
import { XIcon, GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { AppIcon } from "./AppIcon";
import { useWindows, WindowType } from "@/context/WindowContext";

const APPS: { id: string; type: WindowType; label: string }[] = [
  { id: "finder",   type: "finder",   label: "Finder"   },
  { id: "writing",  type: "writing",  label: "Writing"  },
  { id: "projects", type: "projects", label: "Projects" },
  { id: "terminal", type: "terminal", label: "Terminal" },
  { id: "about",    type: "about",    label: "About"    },
];

const SOCIALS = [
  { id: "twitter",  Icon: XIcon,        label: "Twitter / X", url: "https://twitter.com/YOUR_HANDLE"     },
  { id: "linkedin", Icon: LinkedInIcon, label: "LinkedIn",    url: "https://linkedin.com/in/YOUR_HANDLE" },
  { id: "github",   Icon: GitHubIcon,   label: "GitHub",      url: "https://github.com/YOUR_HANDLE"      },
  { id: "email",    Icon: Mail,         label: "Email",       url: "mailto:you@example.com"              },
];

interface Props {
  onOpen: (type: WindowType) => void;
  onGoHome: () => void;
}

export function Dock({ onOpen, onGoHome }: Props) {
  const { windows } = useWindows();
  const isOpen = (type: WindowType) => windows.some((w) => w.type === type && !w.isMinimized);
  const minimized = windows.filter((w) => w.isMinimized);
  const { focusWindow } = useWindows();

  return (
    <>
      {/* Mobile — bottom bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 px-4 pb-[env(safe-area-inset-bottom,8px)] pt-3 bg-white/70 dark:bg-black/40 backdrop-blur-2xl border-t border-gray-200/50 dark:border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.15)] z-50"
        onClick={onGoHome}
      >
        <div className="flex items-center justify-center gap-5">
          {APPS.map((app) => (
            <div key={app.id} className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); onOpen(app.type); }}
                className="transition-all duration-200 active:scale-90 relative"
                aria-label={app.label}
              >
                <AppIcon type={app.type} className="w-11 h-11" />
              </button>
              {isOpen(app.type) && (
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gray-800 dark:bg-white" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Desktop — left sidebar */}
      <div
        className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 w-[76px] py-4 rounded-3xl bg-white/60 dark:bg-black/20 backdrop-blur-2xl border border-gray-200/50 dark:border-white/10 shadow-2xl z-50 flex-col items-center"
        onClick={onGoHome}
      >
        {/* App icons */}
        <div className="flex flex-col items-center gap-4 flex-1">
          {APPS.map((app) => (
            <div key={app.id} className="relative group">
              <button
                onClick={(e) => { e.stopPropagation(); onOpen(app.type); }}
                className="transition-all duration-300 hover:scale-[1.15] active:scale-95 relative mb-1"
                aria-label={app.label}
              >
                <AppIcon type={app.type} />
              </button>
              {isOpen(app.type) && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gray-800 dark:bg-white shadow-[0_0_8px_rgba(0,0,0,0.3)] dark:shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
              )}
              <div className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100]">
                {app.label}
              </div>
            </div>
          ))}
        </div>

        <div className="w-10 h-px bg-gray-300/50 dark:bg-white/10 my-4" />

        {/* Social links */}
        <div className="flex flex-col items-center gap-3 mb-2">
          {SOCIALS.map(({ id, Icon, label, url }) => (
            <div key={id} className="relative group">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-200/50 dark:bg-white/5 hover:bg-gray-300/50 dark:hover:bg-white/10 border border-gray-300/30 dark:border-white/5 transition-all duration-300 hover:scale-110"
                aria-label={label}
              >
                <Icon className="w-5 h-5 text-gray-600 dark:text-white/70 group-hover:text-gray-900 dark:group-hover:text-white" strokeWidth={1.5} />
              </a>
              <div className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100]">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Minimized windows */}
        {minimized.length > 0 && (
          <>
            <div className="w-10 h-px bg-gray-600 my-3" />
            <div className="flex flex-col items-center gap-2">
              {minimized.map((w) => (
                <button
                  key={w.id}
                  onClick={(e) => { e.stopPropagation(); focusWindow(w.id); }}
                  className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-600/30 hover:bg-blue-600/50 transition-all duration-200 hover:scale-110 text-xs font-medium text-blue-300"
                  title={w.title}
                >
                  {w.title.charAt(0)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
