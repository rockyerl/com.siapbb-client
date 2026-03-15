"use client"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import {
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function TeamSwitcher({
      teams,
 }: {
  teams: {
    name: string
    logo: string
    plan: string
  }[]
}) {
  const team = teams[0]

  return (
    <SidebarMenu>
      <SidebarMenuItem className="flex items-center justify-center py-4">
        <Avatar className="h-30 w-30 rounded-xl flex items-center justify-center">
          <AvatarImage
            src={team.logo}
            alt={team.name}
            className="object-contain p-3 mx-auto"
          />
        </Avatar>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}