"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";
import type { WindowData, MenuItem, NotificationData } from "@/types";
import type { User } from "firebase/auth";

interface DesktopContextType {
  user: User;
  windows: WindowData[];
  openWindows: (title: string, url: string) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  updateWindowState: (id: string, updates: Partial<WindowData>) => void;
  activeMenu: string | null;
  setActiveMenu: (menu: string | null) => void;
  notifications: NotificationData[];
  addNotification: (message: string, type?: NotificationData['type']) => void;
  clearNotifications: () => void;
  windowHistory: string[];
}

const DesktopContext = createContext<DesktopContextType | undefined>(undefined);

export function DesktopProvider({ children, user }: { children: ReactNode, user: User }) {
  const [windows, setWindows] = useState<WindowData[]>([]);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [windowHistory, setWindowHistory] = useState<string[]>([]);

  const getTopZIndex = useCallback(() => {
    if (windows.length === 0) return 100;
    return Math.max(...windows.map(w => w.zIndex)) + 1;
  }, [windows]);

  const openWindows = (title: string, url: string) => {
    const newWindow: WindowData = {
      id: `win-${Date.now()}`,
      title,
      url,
      x: window.innerWidth / 2 - 400 + (windows.length % 5) * 20,
      y: window.innerHeight / 2 - 250 + (windows.length % 5) * 20,
      width: 800,
      height: 500,
      zIndex: getTopZIndex(),
      isMaximized: false,
      isMinimized: false,
    };
    setWindows(prev => [...prev, newWindow]);
    setWindowHistory(prev => [...prev, title].slice(-10));
  };
  
  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
  };

  const focusWindow = (id: string) => {
    const topZIndex = getTopZIndex();
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: topZIndex } : w));
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  };

  const toggleMaximizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isMaximized: !w.isMaximized, isMinimized: false };
      }
      return w;
    }));
    focusWindow(id);
  };
  
  const updateWindowState = (id: string, updates: Partial<WindowData>) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  const addNotification = (message: string, type: NotificationData['type'] = 'info') => {
    const newNotification: NotificationData = {
      id: `notif-${Date.now()}`,
      message,
      type,
      timestamp: new Date(),
    };
    setNotifications(prev => [newNotification, ...prev]);
  };
  
  const clearNotifications = () => {
    setNotifications([]);
  };

  const value = {
    user,
    windows,
    openWindows,
    closeWindow,
    focusWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    updateWindowState,
    activeMenu,
    setActiveMenu,
    notifications,
    addNotification,
    clearNotifications,
    windowHistory,
  };

  return <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>;
}

export function useDesktop() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useDesktop must be used within a DesktopProvider");
  }
  return context;
}
