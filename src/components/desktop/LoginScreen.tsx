"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const GoogleIcon = () => (
    <svg className="mr-2 -ml-1 w-4 h-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
        <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.8 512 0 400.2 0 261.8 0 123.3 111.8 13.8 244 13.8c72.3 0 134.3 29.3 179.9 76.2L376.6 140C343.8 112.3 298.2 96 244 96c-87.5 0-159.9 71.6-159.9 159.9s72.4 159.9 159.9 159.9c94.3 0 135.3-65.7 140-101.3H244v-75.9h236.4c2.5 13.2 3.6 27.6 3.6 41.9z"></path>
    </svg>
);


export default function LoginScreen() {
  const { login } = useAuth();
  const bgImage = PlaceHolderImages.find(img => img.id === 'desktop-background');

  return (
    <div className="relative h-screen w-screen">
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
      <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
        <div className="text-center text-white p-8 bg-black/50 backdrop-blur-md rounded-lg shadow-2xl">
          <h2 className="text-3xl font-bold mb-2">Welcome to Wiki Not Pedia WZZM</h2>
          <p className="text-muted-foreground mb-6">Log in to access the desktop</p>
          <Button onClick={login} size="lg">
            <GoogleIcon />
            Sign in with Google
          </Button>
        </div>
      </div>
    </div>
  );
}
