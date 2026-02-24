"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Palette, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarItem {
  href: string
  label: string
  icon: LucideIcon
}

interface DashboardSidebarProps {
  items: SidebarItem[]
  title: string
}

export function DashboardSidebar({ items, title }: DashboardSidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-16 bottom-0 z-40 hidden w-64 border-r border-border bg-sidebar lg:block">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-sidebar-border px-6 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <Palette className="h-4 w-4 text-sidebar-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-sidebar-foreground">
            {title}
          </span>
        </div>
        <nav className="flex-1 px-3 py-4">
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </aside>
  )
}
