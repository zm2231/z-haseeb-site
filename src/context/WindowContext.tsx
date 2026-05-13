"use client";

import { createContext, useCallback, useContext, useState } from "react";

export type WindowType = "about" | "writing" | "projects" | "terminal" | "finder";

export interface WindowState {
  id: string;
  type: WindowType;
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
}

interface WindowContextValue {
  windows: WindowState[];
  openWindow: (type: WindowType, title?: string) => string;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, position: { x: number; y: number }) => void;
  resizeWindow: (id: string, size: { width: number; height: number }) => void;
  getTopZIndex: () => number;
}

const WindowContext = createContext<WindowContextValue | null>(null);

const DEFAULT_SIZES: Record<WindowType, { width: number; height: number }> = {
  about:    { width: 560, height: 480 },
  writing:  { width: 720, height: 560 },
  projects: { width: 680, height: 520 },
  terminal: { width: 560, height: 380 },
  finder:   { width: 680, height: 480 },
};

export function WindowProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [topZ, setTopZ] = useState(100);

  const getTopZIndex = useCallback(() => topZ, [topZ]);

  const openWindow = useCallback(
    (type: WindowType, title?: string) => {
      const existing = windows.find((w) => w.type === type && !w.isMinimized);
      if (existing) {
        setWindows((ws) => ws.map((w) => w.id === existing.id ? { ...w, zIndex: topZ, isMinimized: false } : w));
        setTopZ((z) => z + 1);
        return existing.id;
      }
      const id = `${type}-${Date.now()}`;
      const offset = windows.length * 24;
      const size = DEFAULT_SIZES[type];
      const position = {
        x: Math.max(100, (window.innerWidth - size.width) / 2 + offset),
        y: Math.max(40,  (window.innerHeight - size.height) / 2 + offset - 60),
      };
      const newWin: WindowState = {
        id, type,
        title: title ?? type.charAt(0).toUpperCase() + type.slice(1),
        position, size,
        zIndex: topZ,
        isMinimized: false,
        isMaximized: false,
      };
      setWindows((ws) => [...ws, newWin]);
      setTopZ((z) => z + 1);
      return id;
    },
    [windows, topZ]
  );

  const closeWindow    = useCallback((id: string) => setWindows((ws) => ws.filter((w) => w.id !== id)), []);
  const minimizeWindow = useCallback((id: string) => setWindows((ws) => ws.map((w) => w.id === id ? { ...w, isMinimized: !w.isMinimized } : w)), []);
  const maximizeWindow = useCallback((id: string) => setWindows((ws) => ws.map((w) => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w)), []);

  const focusWindow = useCallback((id: string) => {
    setWindows((ws) => ws.map((w) => w.id === id ? { ...w, zIndex: topZ, isMinimized: false } : w));
    setTopZ((z) => z + 1);
  }, [topZ]);

  const moveWindow   = useCallback((id: string, position: { x: number; y: number }) =>
    setWindows((ws) => ws.map((w) => w.id === id ? { ...w, position } : w)), []);
  const resizeWindow = useCallback((id: string, size: { width: number; height: number }) =>
    setWindows((ws) => ws.map((w) => w.id === id ? { ...w, size } : w)), []);

  return (
    <WindowContext.Provider value={{ windows, openWindow, closeWindow, minimizeWindow, maximizeWindow, focusWindow, moveWindow, resizeWindow, getTopZIndex }}>
      {children}
    </WindowContext.Provider>
  );
}

export function useWindows() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error("useWindows must be used inside WindowProvider");
  return ctx;
}
