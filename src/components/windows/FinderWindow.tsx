"use client";

import { Folder, FileText, User, Terminal, FolderOpen } from "lucide-react";

const ITEMS = [
  { name: "About Me",   icon: User,       type: "about"    },
  { name: "Writing",    icon: FileText,   type: "writing"  },
  { name: "Projects",   icon: FolderOpen, type: "projects" },
  { name: "Terminal",   icon: Terminal,   type: "terminal" },
];

interface Props {
  onOpen: (type: string) => void;
}

export function FinderWindow({ onOpen }: Props) {
  return (
    <div className="h-full flex bg-white dark:bg-[#1E1E1E]">
      {/* Sidebar */}
      <div className="w-40 border-r border-gray-100 dark:border-[#38383A] p-3 bg-gray-50/50 dark:bg-[#252525]">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2 px-2">Favourites</div>
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => onOpen(item.type)}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-200/60 dark:hover:bg-white/5 transition-colors text-sm text-gray-700 dark:text-gray-300"
            >
              <Icon className="w-3.5 h-3.5 text-blue-500" strokeWidth={1.5} />
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Main area */}
      <div className="flex-1 p-6 grid grid-cols-3 gap-4 content-start">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => onOpen(item.type)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-[#2D2D2D] transition-colors group"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-b from-blue-400 to-blue-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <span className="text-xs text-gray-700 dark:text-gray-300 text-center">{item.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
