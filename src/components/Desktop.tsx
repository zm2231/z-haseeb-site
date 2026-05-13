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

export function Desktop() {
  const { windows, openWindow, closeWindow } = useWindows();

  const open = useCallback(
    (type: string) => openWindow(type as WindowType),
    [openWindow]
  );

  const goHome = useCallback(() => {
    windows.forEach((w) => closeWindow(w.id));
  }, [windows, closeWindow]);

  const renderContent = (type: WindowType, id: string) => {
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
      {/* Wallpaper */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(120,80,200,0.3),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(60,100,200,0.2),transparent_60%)]" />

      {/* Menu bar */}
      <div className="absolute top-0 inset-x-0 h-7 bg-black/20 backdrop-blur-md border-b border-white/5 flex items-center px-4 z-40">
        <span className="text-white/80 text-xs font-semibold mr-6">Zain Haseeb</span>
        <div className="flex items-center gap-4 text-white/50 text-xs">
          <span>File</span><span>Edit</span><span>View</span><span>Window</span>
        </div>
        <div className="ml-auto text-white/50 text-xs tabular-nums">
          {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
        </div>
      </div>

      {/* Desktop greeting — shown when no windows open */}
      {windows.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
          <h1 className="text-5xl font-bold text-white/90 tracking-tight mb-2">Zain Haseeb</h1>
          <p className="text-white/40 text-lg">Builder · Writer · Thinker</p>
          <p className="text-white/25 text-sm mt-6">Click an icon in the dock to explore</p>
        </div>
      )}

      {/* Windows */}
      <div className="absolute inset-0 pt-7">
        {windows.map((w) => (
          <WindowFrame key={w.id} windowState={w}>
            {renderContent(w.type, w.id)}
          </WindowFrame>
        ))}
      </div>

      {/* Dock */}
      <Dock onOpen={open} onGoHome={goHome} />
    </div>
  );
}
