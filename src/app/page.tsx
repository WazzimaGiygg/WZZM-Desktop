"use client";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { DesktopProvider } from "@/context/DesktopContext";
import LoginScreen from "@/components/desktop/LoginScreen";
import Desktop from "@/components/desktop/Desktop";
import { Skeleton } from "@/components/ui/skeleton";
import type { User } from "firebase/auth";

function WZZMPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <main>
      {user ? (
        <DesktopProvider user={user}>
          <Desktop />
        </DesktopProvider>
      ) : (
        <LoginScreen />
      )}
    </main>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <WZZMPage />
    </AuthProvider>
  );
}
