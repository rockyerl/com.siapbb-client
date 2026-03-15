"use client";

import {
  LayoutDashboard,
  Users,
} from "lucide-react";
import dynamic from "next/dynamic";
import type * as React from "react";

import {NavUser} from "@/components/nav-user";
import {TeamSwitcher} from "@/components/team-switcher";
import {Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail} from "@/components/ui/sidebar";

const NavMain = dynamic(
  () => import("@/components/nav-main").then((m) => ({default: m.NavMain})),
  {ssr: false}
);

const data = {
  user: {
    name: "Admin",
    email: "admin@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Admin",
      logo: "/images/siapbb.png",
      plan: "Enterprise",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Manajemen DPC",
      url: "/internals/dpc",
      icon: LayoutDashboard,
    },
    {
      title: "Manajemen Pengguna",
      url: "#",
      icon: Users,
      items: [
        {
          title: "Pengguna",
          url: "/internals/users",
        },
      ],
    },
    {
      title: "Manajemen Anggota",
      url: "/internals/member",
      icon: Users,
    },
  ],
};

export function AppSidebar({...props}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}