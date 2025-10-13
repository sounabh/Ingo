"use client";

import React, { type ReactNode, useState, useEffect } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "~/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb";
import {
  Home,
  Plus,
  FolderOpen,
  User,
  ChevronUp,
  Bell,
  LogOut,
  Settings,
} from "lucide-react";
import { UserAvatar } from "@daveyplate/better-auth-ui";
import { authClient } from "~/lib/auth-client";
import { useRouter } from "next/navigation";
import CreditsClient from "~/components/architecural-components/CreditsClient";

/* ======================== Interfaces ======================== */
interface MenuItem {
  title: string;
  url: string;
  icon: React.ElementType;
}

interface User {
  name: string;
  email?: string | null;
  image?: string | null;
}

/* ======================== Account Dropdown Component ======================== */
const AccountDropdown = ({ credits }: { credits: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const session = authClient.useSession();
  const router = useRouter();
  
  const accountItems: MenuItem[] = [
    { title: "Profile", url: "/profile", icon: User },
    { title: "Logout", url: "#logout", icon: LogOut },
  ];

  const handleItemClick = async (url: string) => {
    if (url === "#logout") {
      setIsLoggingOut(true);
      try {
        await authClient.signOut({
          fetchOptions: {
            onSuccess: () => {
              // Redirect to home after successful logout
              router.push("/");
            },
          },
        });
      } catch (error) {
        console.error("Logout failed:", error);
        setIsLoggingOut(false);
      }
    } else {
      router.push(url);
      setIsOpen(false);
    }
  };

  // Only render if session exists
  if (!session.data?.user) {
    return (
      <div className="h-16 w-full rounded-lg bg-[#155DFC]" />
    );
  }

  return (
    <div className="relative">
      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 bottom-full left-0 z-50 mb-2 rounded-lg border border-gray-200 bg-white shadow-lg">
          {accountItems.map((item) => (
            <button
              key={item.title}
              onClick={() => handleItemClick(item.url)}
              disabled={isLoggingOut && item.title === "Logout"}
              className={`flex w-full items-center gap-3 px-3 py-2 text-sm first:rounded-t-lg last:rounded-b-lg transition-all duration-200 ${
                item.title === "Logout"
                  ? isLoggingOut
                    ? "bg-red-100 text-red-700 cursor-not-allowed opacity-75"
                    : "text-red-600 hover:bg-red-50 active:bg-red-100 active:scale-95"
                  : "text-gray-700 hover:bg-gray-50 active:bg-gray-100 active:scale-95"
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.title === "Logout" && isLoggingOut ? "Logging out..." : item.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* Credits Display */}
      <div className="mb-2">
        <CreditsClient credits={credits} />
      </div>

      {/* User Account Button */}
      <div className="flex w-full items-center gap-3 rounded-lg bg-[#155DFC] px-3 py-2 text-sm text-white transition-all duration-200 hover:bg-blue-700 active:scale-95">
        <div className="flex-1 text-left">
          <div className="flex items-center justify-between gap-3 mb-1">
            <p className="font-medium text-sm truncate">
              {session.data.user.name}
            </p>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="shrink-0 p-1 rounded-md hover:bg-white/10 transition-all duration-200 active:scale-90"
              aria-label="Toggle menu"
              type="button"
            >
              <ChevronUp
                className={`h-4 w-4 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
          <p className="text-xs text-gray-300 truncate">
            {session.data.user.email}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ======================== Sidebar Component ======================== */
const AppSidebar = ({
  activeItem,
  setActiveItem,
  credits,
}: {
  activeItem: string;
  setActiveItem: (item: string) => void;
  credits: number;
}) => {
  const router = useRouter();
  
  const mainItems: MenuItem[] = [
    { title: "Dashboard", url: "/dashboard", icon: Home },
    { title: "Create", url: "/dashboard/create", icon: Plus },
    { title: "Projects", url: "/dashboard/projects", icon: FolderOpen },
    {title: "Settings", url: "/dashboard/settings", icon: Settings}
  ];

  const handleNavigation = (item: MenuItem) => {
    setActiveItem(item.title);
    router.push(item.url);
  };

  return (
    <Sidebar className="h-screen w-64 shrink-0 border-r border-gray-200">
      {/* Sidebar Header */}
      <SidebarHeader className="border-b border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Home className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">Ingo</h1>
            <p className="text-xs text-gray-500">v1.0.0</p>
          </div>
        </div>
      </SidebarHeader>

      {/* Sidebar Content */}
      <SidebarContent className="p-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-3">
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={activeItem === item.title}
                    className="w-full"
                  >
                    <button
                      onClick={() => handleNavigation(item)}
                      className={`flex items-center gap-4 rounded-lg px-4 py-3.5 text-base font-semibold transition-all duration-200 active:scale-95 ${
                        activeItem === item.title
                          ? "border border-blue-200 bg-blue-50 text-blue-700"
                          : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                      type="button"
                    >
                      <item.icon
                        className={`h-6 w-6 ${
                          activeItem === item.title
                            ? "text-blue-600"
                            : "text-gray-500"
                        }`}
                      />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Sidebar Footer */}
      <SidebarFooter className="border-t border-gray-100 p-3">
        <AccountDropdown credits={credits} />
      </SidebarFooter>
    </Sidebar>
  );
};

/* ======================== Main Dashboard Layout Component ======================== */
export default function DashboardLayoutClient({ 
  children,
  initialCredits 
}: { 
  children: ReactNode;
  initialCredits: number;
}): React.JSX.Element {
  // State Management
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [credits, setCredits] = useState(initialCredits);
  
  const session = authClient.useSession();

  // Only use initial credits, no auto-refresh
  useEffect(() => {
    setCredits(initialCredits);
  }, [initialCredits]);

  /* ======================== Breadcrumb Configuration ======================== */
  const breadcrumbMap: Record<string, string[]> = {
    Dashboard: ["Home", "Dashboard"],
    Create: ["Home", "Create"],
    Projects: ["Home", "Projects"],
    Settings : ["Home","Settings"]
  };

  const breadcrumbs = breadcrumbMap[activeItem] ?? ["Home"];

  /* ======================== User Data ======================== */
  const user: User = {
    name: session.data?.user.name ?? "",
    email: session.data?.user.email ?? null,
    image: session.data?.user.image ?? null,
  };

  const handleBreadcrumbClick = (e: React.MouseEvent<HTMLAnchorElement>, crumb: string) => {
    e.preventDefault();
    if (crumb === "Home") setActiveItem("Dashboard");
  };

  /* ======================== Render ======================== */
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-gray-50">
        {/* Sidebar */}
        <AppSidebar
          activeItem={activeItem}
          setActiveItem={setActiveItem}
          credits={credits}
        />

        {/* Main Content Area */}
        <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
          
          {/* Header with Breadcrumbs */}
          <header className="z-10 flex shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
            {/* Sidebar Toggle */}
            <SidebarTrigger className="shrink-0 rounded-lg p-2 hover:bg-gray-100 transition-all duration-200 active:scale-95" />

            {/* Breadcrumbs */}
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={crumb}>
                    <BreadcrumbItem>
                      {index === breadcrumbs.length - 1 ? (
                        <BreadcrumbPage className="font-semibold text-gray-900">
                          {crumb}
                        </BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink
                          href="#"
                          className="text-gray-500 hover:text-gray-900 transition-colors duration-200"
                          onClick={(e) => handleBreadcrumbClick(e, crumb)}
                        >
                          {crumb}
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>

            {/* Header Actions */}
            <div className="ml-auto flex items-center gap-3">
              {/* Notifications */}
              <button
                className="relative rounded-lg p-2 hover:bg-gray-100 transition-all duration-200 active:scale-95"
                disabled
                type="button"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5 text-gray-600" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              
              {/* User Avatar */}
              <UserAvatar user={user} className="h-8 w-8 p-1 text-sm" />
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}