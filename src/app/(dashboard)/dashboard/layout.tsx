// app/dashboard/layout.tsx
import { getUserCredits } from "~/app/action/user-server";
import DashboardLayoutClient from "./layout-client";

export default async function DashboardLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const credits = await getUserCredits();
  
  return (
    <DashboardLayoutClient initialCredits={credits}>
      {children}
    </DashboardLayoutClient>
  );
}