"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useDesktop } from '@/context/DesktopContext';
import type { WindowData } from '@/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

type WindowProps = WindowData;

export default function Window(props: WindowProps) {
  const { id, title, url, x, y, width, height, zIndex, isMaximized } = props;
  const { closeWindow, focusWindow, toggleMaximizeWindow, updateWindowState } = useDesktop();

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);
  
  const handleDragStart = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    focusWindow(id);
    dragOffset.current = {
      x: e.clientX - x,
      y: e.clientY - y,
    };
  };
  
  const handleResizeStart = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsResizing(true);
    focusWindow(id);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        updateWindowState(id, {
          x: e.clientX - dragOffset.current.x,
          y: e.clientY - dragOffset.current.y,
        });
      }
      if (isResizing) {
        const newWidth = e.clientX - x;
        const newHeight = e.clientY - y;
        updateWindowState(id, {
          width: Math.max(300, newWidth),
          height: Math.max(200, newHeight),
        });
      }
    };
    
    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, id, x, y, updateWindowState]);

  const windowStyle: React.CSSProperties = isMaximized ? {
    top: 0,
    left: 0,
    width: '100%',
    height: 'calc(100% - 3rem)',
    zIndex,
  } : {
    top: `${y}px`,
    left: `${x}px`,
    width: `${width}px`,
    height: `${height}px`,
    zIndex,
  };
  
  return (
    <Card
      ref={windowRef}
      style={windowStyle}
      onMouseDown={() => focusWindow(id)}
      className={cn(
        "absolute flex flex-col resize-none overflow-hidden bg-card/80 backdrop-blur-lg border-primary/20 shadow-2xl shadow-black/50",
        isMaximized ? "rounded-none" : "rounded-lg"
      )}
    >
      <CardHeader 
        className="flex-row items-center justify-between p-2 bg-primary/80 text-primary-foreground cursor-move select-none"
        onMouseDown={handleDragStart}
        onDoubleClick={() => toggleMaximizeWindow(id)}
      >
        <span className="font-semibold text-sm truncate pl-2">{title}</span>
        <div className="flex items-center space-x-1">
          <button onClick={() => updateWindowState(id, {isMinimized: true})} className="h-6 w-6 rounded hover:bg-black/20 text-center">_</button>
          <button onClick={() => toggleMaximizeWindow(id)} className="h-6 w-6 rounded hover:bg-black/20 text-center">{isMaximized ? '❐' : '□'}</button>
          <button onClick={() => closeWindow(id)} className="h-6 w-6 rounded hover:bg-red-500/90 text-center">×</button>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-grow">
        <iframe src={url} className="w-full h-full border-none bg-white" title={title} />
      </CardContent>
      {!isMaximized && (
        <div 
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-10"
          onMouseDown={handleResizeStart}
        />
      )}
    </Card>
  );
}
