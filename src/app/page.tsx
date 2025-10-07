"use client"

import React from "react";
import { authClient } from "~/lib/auth-client";


const Page =  () => {
  const session  = authClient.useSession()

  return (
    <main className="p-6">
      <div className="w-full h-30 bg-pink-200 text-red-900">
        {typeof window}
        {session ? (
          <pre>{JSON.stringify(session, null, 2)}</pre>
        ) : (
          <p>No active session</p>
        )}
      </div>
    </main>
  );
};

export default Page;
