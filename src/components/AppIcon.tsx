"use client";

import { Terminal, Eye, FolderOpen, User, FileText } from "lucide-react";
import { WindowType } from "@/context/WindowContext";

interface Props {
  type: WindowType;
  className?: string;
}

export function AppIcon({ type, className = "w-12 h-12" }: Props) {
  return (
    <div className={`relative flex items-center justify-center p-0.5 select-none ${className}`}>
      {renderIcon(type)}
    </div>
  );
}

function renderIcon(type: WindowType) {
  switch (type) {
    case "finder":
      return (
        <div className="relative w-full h-full rounded-[11px] overflow-hidden shadow-sm">
          <img src="/icons/finder.webp" alt="Finder" className="w-full h-full object-contain" />
        </div>
      );
    case "writing":
      return (
        <div className="relative w-full h-full rounded-[11px] overflow-hidden shadow-sm">
          <img src="/icons/notes.webp" alt="Writing" className="w-full h-full object-contain" />
        </div>
      );
    case "about":
      return (
        <div className="relative w-full h-full rounded-[11px] overflow-hidden shadow-sm">
          <img src="/icons/user.webp" alt="About" className="w-full h-full object-contain" />
        </div>
      );
    case "terminal":
      return (
        <div className="relative w-full h-full bg-[#1C1C1E] rounded-[11px] overflow-hidden border border-white/15 shadow-inner">
          <div className="absolute top-0 inset-x-0 h-2 bg-[#2C2C2E] border-b border-black/20" />
          <div className="absolute inset-0 flex items-center justify-center mt-1">
            <Terminal className="w-6 h-6 text-green-400" strokeWidth={2} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        </div>
      );
    case "projects":
      return (
        <div className="relative w-full h-full bg-gradient-to-b from-[#BF5AF2] to-[#AF52DE] rounded-[11px] overflow-hidden shadow-inner border border-white/20">
          <div className="absolute inset-0 flex items-center justify-center">
            <FolderOpen className="text-white w-7 h-7" strokeWidth={1.5} />
          </div>
        </div>
      );
  }
}
