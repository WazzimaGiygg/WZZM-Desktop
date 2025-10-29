"use client";

import { useDesktop } from "@/context/DesktopContext";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Bell, AlertTriangle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";

export default function NotificationArea() {
  const { notifications, activeMenu, setActiveMenu } = useDesktop();
  const hasError = notifications.some(n => n.type === 'error');

  const handleToggle = () => {
    const menuName = 'notifications';
    setActiveMenu(activeMenu === menuName ? null : menuName);
  }

  return (
    <Popover open={activeMenu === 'notifications'} onOpenChange={(isOpen) => setActiveMenu(isOpen ? 'notifications' : null)}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative text-white hover:bg-white/10" onClick={handleToggle}>
          <Bell className={`h-5 w-5 ${hasError ? 'text-red-500 animate-pulse' : ''}`} />
          {notifications.length > 0 && (
            <span className="absolute top-1 right-1 flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${hasError ? 'bg-red-400' : 'bg-sky-400'} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${hasError ? 'bg-red-500' : 'bg-sky-500'}`}></span>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 mb-2 border-slate-700 bg-popover/95 backdrop-blur-sm" side="top" align="end">
        <div className="p-4 font-semibold border-b border-slate-700">Notifications</div>
        <ScrollArea className="h-[300px]">
          <div className="p-4 space-y-4">
            {notifications.length > 0 ? (
              notifications.map(notif => (
                <div key={notif.id} className="text-sm flex gap-3">
                  {notif.type === 'error' && <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />}
                  <div>
                    <div className="text-foreground" dangerouslySetInnerHTML={{ __html: notif.message }} />
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDistanceToNow(notif.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No new notifications.</p>
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
