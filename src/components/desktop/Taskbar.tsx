"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useDesktop } from '@/context/DesktopContext';
import { getMenuItems } from '@/app/actions';
import type { MenuItem as MenuItemType } from '@/types';
import { Button } from '@/components/ui/button';
import Clock from './Clock';
import NotificationArea from './NotificationArea';
import Menu from './Menu';
import { Power } from 'lucide-react';

const staticStartLinks: MenuItemType[] = [
    { name: 'Terms of Service', url: 'https://wazzimagiygg.com/Termos%20de%20Servi%C3%A7o.pdf', iconUrl: '/iconmagic.png', menu_target: 'menu_iniciar' },
    { name: 'Privacy Policy', url: 'https://wazzimagiygg.com/Pol%C3%ADtica%20de%20Privacidade.pdf', iconUrl: '/iconmagic.png', menu_target: 'menu_iniciar' },
    { name: 'Contact Administration', url: 'https://wazzimagiygg.com/html/?uid=a13IwrEoc1Jmdi2I3Hve', iconUrl: '/iconmagic.png', menu_target: 'menu_iniciar' },
    { name: 'Logoff', action: 'logout', iconUrl: '/iconmagic.png', menu_target: 'menu_iniciar' }
];

const staticAdminLinks: MenuItemType[] = [
    { name: "Chat (Contact)", url: "https://wazzimagiygg.com/html/?uid=a13IwrEoc1Jmdi2I3Hve", menu_target: 'wiki_pedia' }
];

export default function Taskbar() {
  const { activeMenu, setActiveMenu } = useDesktop();
  const [startItems, setStartItems] = useState<MenuItemType[]>(staticStartLinks);
  const [adminItems, setAdminItems] = useState<MenuItemType[]>(staticAdminLinks);
  const [toolItems, setToolItems] = useState<MenuItemType[]>([]);

  const startBtnRef = useRef<HTMLButtonElement>(null);
  const adminBtnRef = useRef<HTMLButtonElement>(null);
  const toolsBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    async function loadMenus() {
      const allLinks = await getMenuItems();
      setStartItems(prev => [...allLinks.filter(item => item.menu_target === 'menu_iniciar'), ...prev]);
      setAdminItems(prev => [...allLinks.filter(item => item.menu_target === 'wiki_pedia'), ...prev]);
      setToolItems(allLinks.filter(item => item.menu_target === 'ferramentas' && !item.url?.includes('base44')));
    }
    loadMenus();
  }, []);
  
  const handleMenuToggle = (menuName: string) => {
    setActiveMenu(activeMenu === menuName ? null : menuName);
  };
  
  return (
    <>
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-black/80 backdrop-blur-sm flex items-center justify-between px-2 z-50 border-t border-white/20">
        <div className="flex items-center gap-2">
          <Button ref={startBtnRef} className="bg-gray-700/80 hover:bg-primary" onClick={() => handleMenuToggle('start')}>
            <Power className="w-4 h-4 mr-2" /> Iniciar
          </Button>
          <Button ref={adminBtnRef} className="bg-gray-700/80 hover:bg-primary" onClick={() => handleMenuToggle('admin')}>Wiki Not Pédia</Button>
          <Button ref={toolsBtnRef} className="bg-gray-700/80 hover:bg-primary" onClick={() => handleMenuToggle('tools')}>Ferramentas</Button>
        </div>
        <div className="flex items-center gap-4">
          <NotificationArea />
          <Clock />
        </div>
      </div>

      <Menu
        items={startItems}
        isOpen={activeMenu === 'start'}
        onClose={() => setActiveMenu(null)}
        triggerRef={startBtnRef}
      />
      <Menu
        items={adminItems}
        isOpen={activeMenu === 'admin'}
        onClose={() => setActiveMenu(null)}
        triggerRef={adminBtnRef}
      />
      <Menu
        items={toolItems}
        isOpen={activeMenu === 'tools'}
        onClose={() => setActiveMenu(null)}
        triggerRef={toolsBtnRef}
      />
    </>
  );
}
