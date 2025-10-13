// app/dashboard/layout.tsx
import { getUserCredits } from "~/app/action/user-server";
import DashboardLayoutClient from "./layout-client";
import { Providers } from "~/app/provider";

export default async function DashboardLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const credits = await getUserCredits();
  
  return (
    <Providers>
    <DashboardLayoutClient initialCredits={credits}>
      {children}
    </DashboardLayoutClient>
    </Providers>
  );
}