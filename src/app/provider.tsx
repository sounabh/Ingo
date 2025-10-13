/* eslint-disable @typescript-eslint/unbound-method */
"use client";

import { AuthUIProvider } from "@daveyplate/better-auth-ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { authClient } from "~/lib/auth-client";

export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <AuthUIProvider
      authClient={authClient}
      navigate={router.push}
      replace={router.replace}
      onSessionChange={async () => {
        // Get updated session
        const sessionResult = await authClient.getSession();

        // Check if sessionResult contains user
        const session = "data" in sessionResult ? sessionResult.data : null;

        // Refresh router cache for protected routes
        router.refresh();
        console.log('====================================');
        console.log(session,"provider.cc");
        console.log('====================================');

        try {
          if (session?.user && typeof window !== "undefined") {
            const currentPath = window.location.pathname;
            if (currentPath.startsWith("/auth/")) {
              router.push("/dashboard");
            }
          }
        } catch (error) {
          console.log("session check failed", error);
        }
      }}
      Link={Link}
    >
      {children}
    </AuthUIProvider>
  );
}
