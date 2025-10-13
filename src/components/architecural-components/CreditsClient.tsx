// ~/components/architectural-components/CreditsClient.tsx
"use client";

import React, { useState } from "react";
import { Coins } from "lucide-react";
import { authClient } from "~/lib/auth-client";
import { getUserCredits } from "~/app/action/user-server";

interface CreditsClientProps {
  credits?: number;
}

export default function CreditsClient({ credits: initialCredits }: CreditsClientProps) {
  const [credits, setCredits] = useState(initialCredits);
  const [isLoading, setIsLoading] = useState(false);

  async function updateCredits() {
    try {
      setIsLoading(true);
      
      await authClient.checkout({
        products: [
          "11fc4f4d-7752-453f-b8e5-1325b939bd42",
          "6b90dd33-9725-4ed7-b859-b5b66487c910"
        ]
      });

      // Refetch credits using server action
      const updatedCredits = await getUserCredits();
      setCredits(updatedCredits);
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mb-2 rounded-lg border border-gray-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100">
            <Coins className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-600">Credits</p>
            <p className="text-lg font-bold text-gray-900">{credits}</p>
          </div>
        </div>
        <button 
          className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={updateCredits}
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Buy More"}
        </button>
      </div>
    </div>
  );
}