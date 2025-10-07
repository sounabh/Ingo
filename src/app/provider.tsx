/* eslint-disable @typescript-eslint/unbound-method */
"use client";

import { AuthUIProvider } from "@daveyplate/better-auth-ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { authClient } from "~/lib/auth-client";

export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  const session = authClient.useSession();

  return (
    <AuthUIProvider
      authClient={authClient}
      navigate={router.push}
      replace={router.replace}
      onSessionChange={() => {
        // Clear router cache (protected routes)
        router.refresh();

        try {
          if (session.data?.user && typeof window !== "undefined") {
            const currentpath = window.location.pathname;
            if (currentpath.startsWith("/auth/")) {
              router.push("/dashboard");
            }
          }
        } catch (error) {
          console.log("session checked failed", error);
        }
      }}
      Link={Link}
    >
      {children}
    </AuthUIProvider>
  );
}
