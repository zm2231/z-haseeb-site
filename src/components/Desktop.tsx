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
      {/* Wallpaper — deep purple/blue like Pranav's */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)"
      }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_20%_-10%,rgba(120,40,220,0.35),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_110%,rgba(30,80,200,0.25),transparent)]" />

      <MenuBar />

      {/* Desktop greeting */}
      {windows.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
          <h1 className="text-5xl font-bold text-white/90 tracking-tight mb-3">Zain Haseeb</h1>
          <p className="text-white/40 text-lg font-light">Builder · Writer · Thinker</p>
          <p className="text-white/20 text-sm mt-8">Click an icon in the dock to explore</p>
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
