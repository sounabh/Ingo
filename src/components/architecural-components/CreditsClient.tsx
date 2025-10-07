// ~/components/architectural-components/CreditsClient.tsx
"use client";

import React from "react";
import { Coins } from "lucide-react";

interface CreditsClientProps {
  credits?: number;
}

export default function CreditsClient({ credits = 0 }: CreditsClientProps) {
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
        <button className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-amber-600">
          Buy More
        </button>
      </div>
    </div>
  );
}