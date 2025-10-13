"use client";

import {
  AccountSettingsCards,
  RedirectToSignIn,
  SecuritySettingsCards,
  SignedIn,
} from "@daveyplate/better-auth-ui";
import { Loader } from "lucide-react";
import React, { useEffect, useState } from "react";
import { authClient } from "~/lib/auth-client";

const Page = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        await authClient.getSession();
      } catch (error) {
        console.error("User is not signed up", error);
      } finally {
        setLoading(false);
      }
    };

    void checkSession();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-8">
          <Loader className="text-primary h-8 w-8 animate-spin"></Loader>
          <p className="text-muted-foreground text-sm">
            Loading your settings..
          </p>
        </div>
      </div>
    );
  }

 return (
    <>
      <RedirectToSignIn></RedirectToSignIn>
      <SignedIn>
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <h1 className="from-foreground to-foreground/70 bg-gradient-to-r bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              Account Settings
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your account preferences and security settings{" "}
            </p>
          </div>

          <div className="space-y-6">
            <AccountSettingsCards className="w-full"></AccountSettingsCards>
            <SecuritySettingsCards className="w-full"></SecuritySettingsCards>
          </div>
        </div>
      </SignedIn>
    </>
  );
};

export default Page;
