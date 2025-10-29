"use client";

import Image from "next/image";
import { useDesktop } from "@/context/DesktopContext";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useDesktopEffects } from "@/hooks/useDesktopEffects";
import Taskbar from "./Taskbar";
import Window from "./Window";

export default function Desktop() {
  const { windows } = useDesktop();
  const bgImage = PlaceHolderImages.find(img => img.id === 'desktop-background');
  
  useDesktopEffects();

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {bgImage && (
         <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          data-ai-hint={bgImage.imageHint}
          fill
          priority
          className="object-cover"
        />
      )}
      <div className="relative z-10 h-full w-full">
        {windows.filter(w => !w.isMinimized).map(window => (
          <Window key={window.id} {...window} />
        ))}
      </div>
      <Taskbar />
    </div>
  );
}
