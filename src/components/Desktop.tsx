"use client";

import { useCallback } from "react";
import { WindowFrame } from "./WindowFrame";
import { Dock } from "./Dock";
import { AboutWindow } from "./windows/AboutWindow";
import { WritingWindow } from "./windows/WritingWindow";
import { ProjectsWindow } from "./windows/ProjectsWindow";
import { TerminalWindow } from "./windows/TerminalWindow";
import { FinderWindow } from "./windows/FinderWindow";
import { useWindows, WindowType } from "@/context/WindowContext";

function MenuBar() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const date = now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  return (
    <div className="absolute top-0 inset-x-0 h-7 bg-black/30 backdrop-blur-md border-b border-white/5 flex items-center px-4 z-40 select-none">
      <span className="text-white/90 text-xs font-semibold mr-6 tracking-tight">Zain Haseeb</span>
      <div className="flex items-center gap-5 text-white/40 text-xs">
        <span className="hover:text-white/70 cursor-default transition-colors">File</span>
        <span className="hover:text-white/70 cursor-default transition-colors">Edit</span>
        <span className="hover:text-white/70 cursor-default transition-colors">View</span>
        <span className="hover:text-white/70 cursor-default transition-colors">Window</span>
      </div>
      <div className="ml-auto flex items-center gap-3 text-white/50 text-xs tabular-nums">
        <span>{date}</span>
        <span className="text-white/30">·</span>
        <span>{time}</span>
      </div>
    </div>
  );
}

export function Desktop() {
  const { windows, openWindow, closeWindow } = useWindows();

  const open = useCallback(
    (type: string) => openWindow(type as WindowType),
    [openWindow]
  );

  const goHome = useCallback(() => {
    windows.forEach((w) => closeWindow(w.id));
  }, [windows, closeWindow]);

  const renderContent = (type: WindowType) => {
    switch (type) {
      case "about":    return <AboutWindow />;
      case "writing":  return <WritingWindow />;
      case "projects": return <ProjectsWindow />;
      case "terminal": return <TerminalWindow />;
      case "finder":   return <FinderWindow onOpen={open} />;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden" onClick={goHome}>
      {/* Wallpaper — dark mesh gradient, professional/AI aesthetic */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 80% 60% at 20% 30%, #1a0533 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 70%, #0c1a3d 0%, transparent 60%), radial-gradient(ellipse 100% 100% at 50% 50%, #080818 0%, #0a0a1a 100%)"
      }} />
      {/* Accent glows */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 40% 40% at 15% 50%, rgba(94,92,230,0.18) 0%, transparent 70%), radial-gradient(ellipse 35% 35% at 85% 30%, rgba(191,90,242,0.12) 0%, transparent 70%), radial-gradient(ellipse 30% 30% at 60% 85%, rgba(10,132,255,0.1) 0%, transparent 70%)"
      }} />
      {/* Subtle noise grain */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px"
      }} />

      <MenuBar />

      {/* Desktop greeting */}
      {windows.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center select-none pl-[76px] z-10">
          <div className="text-center max-w-xl px-8">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5E5CE6] to-[#BF5AF2] flex items-center justify-center text-white text-3xl font-bold shadow-2xl shadow-[#5E5CE6]/30 mx-auto mb-6 pointer-events-none">
              Z
            </div>

            <h1 className="text-5xl font-bold text-white tracking-tight mb-3 pointer-events-none">Zain Haseeb</h1>
            <p className="text-white/50 text-lg font-light mb-8 pointer-events-none">Product & Strategy · GM Fleet · StrAItegy Hub</p>

            {/* Quick-open buttons */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {[
                { label: "About",    type: "about"    as const, icon: "👤" },
                { label: "Writing",  type: "writing"  as const, icon: "📝" },
                { label: "Projects", type: "projects" as const, icon: "📁" },
              ].map(({ label, type, icon }) => (
                <button
                  key={label}
                  onClick={(e) => { e.stopPropagation(); open(type); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/50 hover:text-white/80 text-sm transition-all duration-200 cursor-pointer"
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <p className="text-white/20 text-xs mt-8 tracking-widest uppercase pointer-events-none">or click an icon in the dock</p>
          </div>
        </div>
      )}

      {/* Windows */}
      <div className="absolute inset-0 pt-7">
        {windows.map((w) => (
          <WindowFrame key={w.id} windowState={w}>
            {renderContent(w.type)}
          </WindowFrame>
        ))}
      </div>

      <Dock onOpen={open} onGoHome={goHome} />
    </div>
  );
}
