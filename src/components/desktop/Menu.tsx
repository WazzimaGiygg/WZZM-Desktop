"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useDesktop } from '@/context/DesktopContext';
import { useAuth } from '@/context/AuthContext';
import type { MenuItem as MenuItemType } from '@/types';

interface MenuProps {
  items: MenuItemType[];
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
}

export default function Menu({ items, isOpen, onClose, triggerRef }: MenuProps) {
  const { openWindows } = useDesktop();
  const { logout } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);
  
  const handleItemClick = (item: MenuItemType) => {
    if (item.action === 'logout') {
      logout();
    } else if (item.url) {
      openWindows(item.name, item.url);
    }
    onClose();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && menuRef.current && !menuRef.current.contains(event.target as Node) && !triggerRef.current?.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const triggerRect = triggerRef.current?.getBoundingClientRect();
  const style: React.CSSProperties = triggerRect ? {
    position: 'absolute',
    bottom: '3.5rem',
    left: `${triggerRect.left}px`,
  } : {};

  return (
    <div
      ref={menuRef}
      style={style}
      className="w-72 bg-black/80 backdrop-blur-md text-white rounded-lg p-2 shadow-lg z-50 animate-in fade-in-0 zoom-in-95"
    >
      {items.map((item, index) => (
        <div
          key={index}
          onClick={() => handleItemClick(item)}
          className="flex items-center p-2 rounded-md cursor-pointer hover:bg-primary transition-colors gap-2 text-sm"
        >
          {item.iconUrl && (
            <Image
              src={item.iconUrl.startsWith('http') ? item.iconUrl : `/icons/${item.iconUrl}`}
              alt={`${item.name} icon`}
              width={20}
              height={20}
              unoptimized
              onError={(e) => e.currentTarget.style.display = 'none'}
            />
          )}
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
}
