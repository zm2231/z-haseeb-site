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
  const { windows, focusWindow } = useWindows();
  const isOpen = (type: WindowType) => windows.some((w) => w.type === type && !w.isMinimized);
  const minimized = windows.filter((w) => w.isMinimized);

  return (
    <>
      {/* Mobile — bottom bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 px-4 pb-[env(safe-area-inset-bottom,8px)] pt-3 bg-white/70 dark:bg-black/40 backdrop-blur-2xl border-t border-gray-200/50 dark:border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.15)] z-50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center gap-4">
          {APPS.map((app) => (
            <div key={app.id} className="relative flex flex-col items-center">
              <button
                onClick={(e) => { e.stopPropagation(); onOpen(app.type); }}
                className="transition-all duration-200 active:scale-90"
                aria-label={app.label}
              >
                <AppIcon type={app.type} className="w-12 h-12" />
              </button>
              {isOpen(app.type) && (
                <div className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-gray-800 dark:bg-white" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Desktop — left sidebar */}
      <div
        className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 w-[72px] py-4 rounded-3xl bg-white/10 dark:bg-black/30 backdrop-blur-2xl border border-white/10 shadow-2xl z-50 flex-col items-center gap-1"
        onClick={(e) => e.stopPropagation()}
      >
        {/* App icons */}
        <div className="flex flex-col items-center gap-1">
          {APPS.map((app) => (
            <div key={app.id} className="relative group flex flex-col items-center">
              {/* Tooltip */}
              <div className="absolute left-full ml-3 px-2.5 py-1 bg-gray-900/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-[100] shadow-xl">
                {app.label}
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onOpen(app.type); }}
                className="transition-all duration-200 hover:scale-110 active:scale-95 p-1.5 rounded-2xl hover:bg-white/10"
                aria-label={app.label}
              >
                <AppIcon type={app.type} className="w-11 h-11" />
              </button>
              {isOpen(app.type) && (
                <div className="w-1 h-1 rounded-full bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.8)] mb-0.5" />
              )}
            </div>
          ))}
        </div>

        <div className="w-8 h-px bg-white/20 my-2" />

        {/* Social links */}
        <div className="flex flex-col items-center gap-1">
          {SOCIALS.map(({ id, Icon, label, url }) => (
            <div key={id} className="relative group">
              <div className="absolute left-full ml-3 px-2.5 py-1 bg-gray-900/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-[100] shadow-xl">
                {label}
              </div>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 transition-all duration-200 hover:scale-110 hover:border-white/20"
                aria-label={label}
              >
                <Icon className="w-4 h-4 text-white/60 group-hover:text-white/90 transition-colors" />
              </a>
            </div>
          ))}
        </div>

        {/* Minimized windows */}
        {minimized.length > 0 && (
          <>
            <div className="w-8 h-px bg-white/20 my-2" />
            <div className="flex flex-col items-center gap-1">
              {minimized.map((w) => (
                <button
                  key={w.id}
                  onClick={(e) => { e.stopPropagation(); focusWindow(w.id); }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-500/30 hover:bg-blue-500/50 transition-all duration-200 hover:scale-110 text-xs font-semibold text-blue-200"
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
