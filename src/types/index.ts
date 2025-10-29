export interface MenuItem {
  name: string;
  url?: string;
  iconUrl?: string;
  menu_target: 'menu_iniciar' | 'wiki_pedia' | 'ferramentas';
  action?: 'logout';
}

export interface WindowData {
  id: string;
  title: string;
  url: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMaximized: boolean;
  isMinimized: boolean;
}

export interface NotificationData {
  id: string;
  message: string;
  type: 'info' | 'error' | 'success';
  timestamp: Date;
}
