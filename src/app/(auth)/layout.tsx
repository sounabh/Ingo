import type { ReactNode } from "react";
import "~/styles/globals.css";
import { Providers } from "../provider";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <Providers>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <div className="flex min-h-screen flex-col lg:flex-row">
          {/* Left Side - Mango Showcase */}
          <div className="relative hidden flex-1 items-center justify-center overflow-hidden mango-gradient lg:flex">
            {/* Enhanced mango glow effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,247,237,0.4),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(251,146,60,0.3),transparent_60%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(245,158,11,0.2),transparent_70%)]"></div>

            {/* Floating mango elements - Reduced for compact layout */}
            <div className="pointer-events-none absolute inset-0 opacity-25">
              <div className="absolute top-8 left-12 animate-mango-float text-6xl" style={{ animationDelay: '0s' }}>
                🥭
              </div>
              <div className="absolute right-16 bottom-12 animate-mango-float text-7xl" style={{ animationDelay: '1s' }}>
                🥭
              </div>
              <div className="absolute top-1/3 right-1/4 animate-mango-float text-5xl" style={{ animationDelay: '2s' }}>
                🥭
              </div>
              <div className="absolute bottom-8 left-1/4 animate-mango-float text-6xl" style={{ animationDelay: '1.5s' }}>
                🥭
              </div>
            </div>

            {/* Mango-themed decorative elements */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-32 left-24 h-32 w-32 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 blur-xl"></div>
              <div className="absolute bottom-32 right-32 h-48 w-48 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 blur-2xl"></div>
              <div className="absolute top-1/2 left-1/3 h-24 w-24 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 blur-lg"></div>
            </div>

            {/* Main Content with mango styling - Compact Version */}
            <div className="relative z-10 w-full max-w-lg space-y-6 p-8 text-center">
              {/* Compact header */}
              <div className="space-y-2">
                <h1 className="text-4xl font-extrabold leading-tight text-[#3B2F1B]">
                  Transform Images <br />
                  <span className="mango-text-gradient drop-shadow-sm">
                    with Mango Magic
                  </span>
                </h1>
                
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-xl">🥭</span>
                  <p className="text-base font-semibold text-[#8B4513]">
                    Sweet. Smooth. Stunning.
                  </p>
                  <span className="text-xl">🥭</span>
                </div>
              </div>

              {/* Compact subtext */}
              <p className="mx-auto max-w-sm text-base font-semibold leading-relaxed text-[#3B2F1B]">
                AI-powered photo editing with tropical creativity and professional results.
              </p>

              {/* Compact features */}
              <div className="mx-auto max-w-sm space-y-3 text-left">
                <div className="group flex items-center space-x-3 rounded-lg bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md">
                    🪄
                  </div>
                  <div>
                    <span className="block font-bold text-[#3B2F1B]">AI Enhancement</span>
                    <span className="text-xs text-[#8B4513]">Tropical intelligence</span>
                  </div>
                </div>

                <div className="group flex items-center space-x-3 rounded-lg bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-amber-500 text-white shadow-md">
                    🎨
                  </div>
                  <div>
                    <span className="block font-bold text-[#3B2F1B]">Studio Quality</span>
                    <span className="text-xs text-[#8B4513]">Mango smooth results</span>
                  </div>
                </div>

                <div className="group flex items-center space-x-3 rounded-lg bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-400 to-red-400 text-white shadow-md">
                    ⚡
                  </div>
                  <div>
                    <span className="block font-bold text-[#3B2F1B]">Ultra-Fast</span>
                    <span className="text-xs text-[#8B4513]">Lightning speed</span>
                  </div>
                </div>
              </div>

              {/* Compact stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/20 p-4 backdrop-blur-sm text-center transition-all hover:bg-white/30">
                  <p className="text-3xl font-extrabold text-[#F59E0B] drop-shadow">1K+</p>
                  <p className="text-xs font-semibold text-[#3B2F1B] opacity-90">Images</p>
                </div>
                <div className="rounded-xl bg-white/20 p-4 backdrop-blur-sm text-center transition-all hover:bg-white/30">
                  <p className="text-3xl font-extrabold text-[#FB923C] drop-shadow">500+</p>
                  <p className="text-xs font-semibold text-[#3B2F1B] opacity-90">Users</p>
                </div>
                <div className="rounded-xl bg-white/20 p-4 backdrop-blur-sm text-center transition-all hover:bg-white/30">
                  <div className="flex items-center justify-center space-x-1">
                    <p className="text-3xl font-extrabold text-[#EAB308] drop-shadow">4.8</p>
                    <span className="text-lg">🥭</span>
                  </div>
                  <p className="text-xs font-semibold text-[#3B2F1B] opacity-90">Rating</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Auth Form with mango theme - Compact */}
          <div className="flex flex-1 items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50 p-6">
            <div className="w-full max-w-sm space-y-3">
              {/* Compact mango header */}
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 text-sm shadow-lg -mt-1">
                  🥭
                </div>
                <h2 className="text-xl font-bold text-[#3B2F1B]">
                  Welcome to Mango Magic
                </h2>
                <p className="text-xs text-[#8B4513] mt-1">
                  Sweet editing awaits you
                </p>
              </div>
              
              {/* Compact auth form container */}
              <div className="mango-shadow rounded-2xl bg-white/90 p-6 backdrop-blur-sm border border-orange-200">
                {children}
              </div>
            </div>
          </div>
        </div>
      </body>
    </Providers>
  );
}