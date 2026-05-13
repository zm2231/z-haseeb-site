"use client";

import { useEffect, useRef, useState } from "react";
import { useWindows, WindowState } from "@/context/WindowContext";

interface Props {
  windowState: WindowState;
  children: React.ReactNode;
}

export function WindowFrame({ windowState, children }: Props) {
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, moveWindow, resizeWindow } = useWindows();
  const ref = useRef<HTMLDivElement>(null);

  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizing, setResizing] = useState(false);
  const [resizeDir, setResizeDir] = useState<string | null>(null);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, w: 0, h: 0, wx: 0, wy: 0 });

  const { id, title, position, size, zIndex, isMinimized, isMaximized } = windowState;

  useEffect(() => {
    if (!dragging && !resizing) return;

    const onMove = (e: MouseEvent) => {
      if (dragging) {
        moveWindow(id, { x: e.clientX - dragOffset.x, y: Math.max(0, e.clientY - dragOffset.y) });
      } else if (resizing && resizeDir) {
        let dx = e.clientX - resizeStart.x;
        let dy = e.clientY - resizeStart.y;
        let w = resizeStart.w, h = resizeStart.h, wx = resizeStart.wx, wy = resizeStart.wy;

        if (resizeDir.includes("e")) w = Math.max(320, resizeStart.w + dx);
        if (resizeDir.includes("w")) { const nw = Math.max(320, resizeStart.w - dx); wx = resizeStart.wx + (resizeStart.w - nw); w = nw; }
        if (resizeDir.includes("s")) h = Math.max(200, resizeStart.h + dy);
        if (resizeDir.includes("n")) { const nh = Math.max(200, resizeStart.h - dy); wy = resizeStart.wy + (resizeStart.h - nh); h = nh; }

        resizeWindow(id, { width: w, height: h });
        if (wx !== resizeStart.wx || wy !== resizeStart.wy) moveWindow(id, { x: wx, y: wy });
      }
    };
    const onUp = () => { setDragging(false); setResizing(false); setResizeDir(null); };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    return () => { document.removeEventListener("mousemove", onMove); document.removeEventListener("mouseup", onUp); };
  }, [dragging, resizing, dragOffset, resizeStart, resizeDir, id, moveWindow, resizeWindow]);

  if (isMinimized) return null;

  const style: React.CSSProperties = isMaximized
    ? { position: "fixed", inset: 0, zIndex }
    : { position: "absolute", left: position.x, top: position.y, width: size.width, height: size.height, zIndex };

  const startResize = (e: React.MouseEvent, dir: string) => {
    e.stopPropagation(); e.preventDefault();
    if (isMaximized) return;
    focusWindow(id);
    setResizing(true); setResizeDir(dir);
    setResizeStart({ x: e.clientX, y: e.clientY, w: size.width, h: size.height, wx: position.x, wy: position.y });
  };

  return (
    <>
      {/* Mobile full-screen */}
      <div
        className="md:hidden fixed inset-0 top-8 z-50 flex flex-col bg-white dark:bg-[#1E1E1E] animate-in fade-in duration-150"
        style={{ zIndex }}
        onMouseDown={() => focusWindow(id)}
      >
        <button
          onClick={() => closeWindow(id)}
          className="absolute left-3 top-3 z-50 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/80 backdrop-blur-md"
        >
          Close
        </button>
        <div className="flex-1 overflow-auto">{children}</div>
      </div>

      {/* Desktop window */}
      <div
        ref={ref}
        style={style}
        className={`hidden md:flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)] bg-white dark:bg-[#1E1E1E] border border-gray-200 dark:border-[#38383A] ${isMaximized ? "" : "rounded-2xl animate-in fade-in duration-150"}`}
        onMouseDown={() => focusWindow(id)}
      >
        {/* Title bar */}
        <div
          className="flex items-center h-11 px-4 border-b border-gray-200 dark:border-[#38383A] bg-gray-100/50 dark:bg-[#2D2D2D]/50 select-none"
          style={{ cursor: dragging ? "grabbing" : "grab" }}
          onMouseDown={(e) => {
            if (isMaximized) return;
            focusWindow(id); setDragging(true);
            setDragOffset({ x: e.clientX - position.x, y: e.clientY - position.y });
          }}
          onDoubleClick={() => maximizeWindow(id)}
        >
          {/* Traffic lights */}
          <div className="flex items-center gap-2 mr-4">
            {[
              { color: "#FF5F57", label: "×", action: () => closeWindow(id) },
              { color: "#FEBC2E", label: "−", action: () => minimizeWindow(id) },
              { color: "#28C840", label: "+", action: () => maximizeWindow(id) },
            ].map(({ color, label, action }) => (
              <button
                key={color}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => { e.stopPropagation(); action(); }}
                className="w-3 h-3 rounded-full group relative transition-opacity"
                style={{ background: color }}
                aria-label={label}
              >
                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-[8px] text-black/60 font-bold leading-none">
                  {label}
                </span>
              </button>
            ))}
          </div>
          <div className="flex-1 text-center">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{title}</span>
          </div>
          <div className="w-16" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">{children}</div>

        {/* Resize handles */}
        {!isMaximized && (
          <>
            <div className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize" onMouseDown={(e) => startResize(e, "nw")} />
            <div className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize" onMouseDown={(e) => startResize(e, "ne")} />
            <div className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize" onMouseDown={(e) => startResize(e, "sw")} />
            <div className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize" onMouseDown={(e) => startResize(e, "se")} />
            <div className="absolute top-0 left-3 right-3 h-1 cursor-n-resize" onMouseDown={(e) => startResize(e, "n")} />
            <div className="absolute bottom-0 left-3 right-3 h-1 cursor-s-resize" onMouseDown={(e) => startResize(e, "s")} />
            <div className="absolute left-0 top-3 bottom-3 w-1 cursor-w-resize" onMouseDown={(e) => startResize(e, "w")} />
            <div className="absolute right-0 top-3 bottom-3 w-1 cursor-e-resize" onMouseDown={(e) => startResize(e, "e")} />
          </>
        )}
      </div>
    </>
  );
}
