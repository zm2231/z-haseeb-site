"use client";

import { FileText, FolderOpen, User, Terminal, Search } from "lucide-react";
import { WindowType } from "@/context/WindowContext";

interface Props {
  type: WindowType;
  className?: string;
}

export function AppIcon({ type, className = "w-12 h-12" }: Props) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <div className="relative w-full h-full">{renderIcon(type)}</div>
    </div>
  );
}

function renderIcon(type: WindowType) {
  switch (type) {
    case "finder":
      return (
        <div className="relative w-full h-full rounded-[22%] overflow-hidden shadow-md">
          {/* Finder: two-tone face */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#5AC8FA] to-[#007AFF]" />
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Finder face SVG */}
            <svg viewBox="0 0 60 60" className="w-[75%] h-[75%]" fill="none">
              {/* Left face - blue */}
              <rect x="2" y="8" width="28" height="44" rx="6" fill="#1A6EBF" />
              {/* Right face - light */}
              <rect x="30" y="8" width="28" height="44" rx="6" fill="#E8F4FF" />
              {/* Left eyes */}
              <circle cx="15" cy="26" r="4" fill="white" />
              <circle cx="16" cy="27" r="2" fill="#1A6EBF" />
              {/* Right eyes */}
              <circle cx="45" cy="26" r="4" fill="#1A6EBF" />
              <circle cx="46" cy="27" r="2" fill="white" />
              {/* Smile */}
              <path d="M18 38 Q30 46 42 38" stroke="#1A6EBF" strokeWidth="3" strokeLinecap="round" fill="none" />
              {/* Nose */}
              <rect x="27" y="30" width="6" height="3" rx="1.5" fill="#1A6EBF" opacity="0.4" />
            </svg>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      );

    case "writing":
      return (
        <div className="relative w-full h-full rounded-[22%] overflow-hidden shadow-md">
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDE7] to-[#FFF9C4]" />
          {/* Ruled lines */}
          {[28, 36, 44, 52, 60, 68].map((y) => (
            <div key={y} className="absolute left-[18%] right-[12%] h-[1px] bg-[#90CAF9]/60" style={{ top: `${y}%` }} />
          ))}
          {/* Red margin line */}
          <div className="absolute top-0 bottom-0 left-[22%] w-[1px] bg-red-300/70" />
          {/* Pencil */}
          <div className="absolute inset-0 flex items-center justify-center">
            <FileText className="w-[45%] h-[45%] text-yellow-600/80" strokeWidth={1.5} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-200/30 to-transparent pointer-events-none" />
        </div>
      );

    case "about":
      return (
        <div className="relative w-full h-full rounded-[22%] overflow-hidden shadow-md">
          <div className="absolute inset-0 bg-gradient-to-b from-[#5E5CE6] to-[#3634A3]" />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "20% 20%"
          }} />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-[6%]">
            {/* Head */}
            <div className="w-[34%] h-[34%] rounded-full bg-white/95 mb-[-5%] shadow-sm" />
            {/* Body */}
            <div className="w-[62%] h-[40%] rounded-t-[50%] bg-white/90 shadow-sm" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#3634A3]/40 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/30" />
        </div>
      );

    case "terminal":
      return (
        <div className="relative w-full h-full rounded-[22%] overflow-hidden shadow-md">
          <div className="absolute inset-0 bg-[#1C1C1E]" />
          {/* Title bar dots */}
          <div className="absolute top-0 inset-x-0 h-[20%] bg-[#2C2C2E] border-b border-black/30 flex items-center px-[10%] gap-[6%]">
            <div className="w-[13%] aspect-square rounded-full bg-[#FF5F57]" />
            <div className="w-[13%] aspect-square rounded-full bg-[#FEBC2E]" />
            <div className="w-[13%] aspect-square rounded-full bg-[#28C840]" />
          </div>
          {/* SVG terminal content — no text nodes, no font-size issues */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 48 48" fill="none" style={{ top: "20%" }}>
            {/* prompt line 1 */}
            <text x="4" y="22" fontSize="5" fill="#28C840" fontFamily="monospace">~</text>
            <text x="9" y="22" fontSize="5" fill="#fff" fontFamily="monospace">% ls</text>
            {/* output */}
            <text x="4" y="30" fontSize="4" fill="#5AC8FA" fontFamily="monospace">writing  about</text>
            {/* prompt line 2 */}
            <text x="4" y="38" fontSize="5" fill="#28C840" fontFamily="monospace">~</text>
            <text x="9" y="38" fontSize="5" fill="#fff" fontFamily="monospace">% </text>
            <rect x="14" y="33" width="3" height="6" fill="#fff" opacity="0.8" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        </div>
      );

    case "projects":
      return (
        <div className="relative w-full h-full rounded-[22%] overflow-hidden shadow-md">
          <div className="absolute inset-0 bg-gradient-to-b from-[#BF5AF2] to-[#9B59B6]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <FolderOpen className="w-[55%] h-[55%] text-white drop-shadow-md" strokeWidth={1.5} />
          </div>
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      );
  }
}
