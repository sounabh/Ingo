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
} from "lucide-react";
import { UserAvatar } from "@daveyplate/better-auth-ui";
import { authClient } from "~/lib/auth-client";
import { useRouter } from "next/navigation";
import CreditsClient from "~/components/architecural-components/CreditsClient";
import { getUserCredits } from "~/app/action/user-server";

/* ======================== Sidebar Menu Item Interface ======================== */
interface MenuItem {
  title: string;
  url: string;
  icon: React.ElementType;
}

/* ======================== Account Dropdown ======================== */
const AccountDropdown = ({ credits }: { credits: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const accountItems: MenuItem[] = [
    { title: "Profile", url: "/profile", icon: User },
    { title: "Logout", url: "#logout", icon: User },
  ];

  const session = authClient.useSession();

  return (
    <div className="relative">
      {isOpen && (
        <div className="absolute right-0 bottom-full left-0 z-50 mb-2 rounded-lg border border-gray-200 bg-white shadow-lg">
          {accountItems.map((item) => (
            <a
              key={item.title}
              href={item.url}
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 first:rounded-t-lg last:rounded-b-lg hover:bg-gray-50"
            >
              <item.icon className="h-4 w-4" />
              <span>{item.title}</span>
            </a>
          ))}
        </div>
      )}

      <CreditsClient credits={credits} />

      <button className="flex w-full items-center gap-3 rounded-lg bg-[#155DFC] px-3 py-2 text-sm text-white">
        <div className="flex-1 text-left">
          <div className="flex items-center justify-between gap-3 mb-1">
            <p className="font-medium text-sm truncate">{session.data?.user.name}</p>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="shrink-0 p-1 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              <ChevronUp
                className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>
          <p className="text-xs text-gray-300 truncate">{session.data?.user.email}</p>
        </div>
      </button>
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
  const mainItems: MenuItem[] = [
    { title: "Dashboard", url: "/dashboard", icon: Home },
    { title: "Create", url: "/dashboard/create", icon: Plus },
    { title: "Projects", url: "/dashboard/projects", icon: FolderOpen },
  ];

  const router = useRouter();
  
  return (
    <Sidebar className="h-screen w-64 shrink-0 border-r border-gray-200">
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
                    <a
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveItem(item.title);
                        router.push(item.url);
                      }}
                      className={`flex items-center gap-4 rounded-lg px-4 py-3.5 text-base font-semibold transition-all duration-200 ${
                        activeItem === item.title
                          ? "border border-blue-200 bg-blue-50 text-blue-700"
                          : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      <item.icon
                        className={`h-6 w-6 ${
                          activeItem === item.title
                            ? "text-blue-600"
                            : "text-gray-500"
                        }`}
                      />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-gray-100 p-3">
        <AccountDropdown credits={credits} />
      </SidebarFooter>
    </Sidebar>
  );
};

/* ======================== Dashboard Layout ======================== */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [credits, setCredits] = useState(0);
  const session = authClient.useSession();

  // Fetch credits on mount
  useEffect(() => {
    const fetchCredits = async () => {
      try {
        const userCredits = await getUserCredits();
        setCredits(userCredits);
      } catch (error) {
        console.error("Failed to fetch credits:", error);
      }
    };

    if (session.data?.user) {
      void fetchCredits();
    }
  }, [session.data?.user]);

  const breadcrumbMap: Record<string, string[]> = {
    Dashboard: ["Home", "Dashboard"],
    Create: ["Home", "Create"],
    Projects: ["Home", "Projects"],
  };

  const user = {
    name: session.data?.user.name ?? "",
    email: session.data?.user.email,
    image: session.data?.user.image,
  };

  const breadcrumbs = breadcrumbMap[activeItem] ?? ["Home"];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-gray-50">
        {/* Sidebar */}
        <AppSidebar 
          activeItem={activeItem} 
          setActiveItem={setActiveItem}
          credits={credits}
        />

        {/* Main Content */}
        <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
          {/* Header with breadcrumbs */}
          <header className="z-10 flex shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
            <SidebarTrigger className="shrink-0 rounded-lg p-2 hover:bg-gray-100" />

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
                          className="text-gray-500 hover:text-gray-900"
                          onClick={(e) => {
                            e.preventDefault();
                            if (crumb === "Home") setActiveItem("Dashboard");
                          }}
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

            {/* Header actions */}
            <div className="ml-auto flex items-center gap-3">
              <button
                className="relative rounded-lg p-2 hover:bg-gray-100"
                disabled
              >
                <Bell className="h-5 w-5 text-gray-600" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              <UserAvatar
                user={user}
                className="h-8 w-8 p-1 text-sm"
              />
            </div>
          </header>

          {/* Children */}
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}