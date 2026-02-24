"use client"

import {
  LayoutDashboard,
  Users,
  ImageIcon,
  BarChart3,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"

const sidebarItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Manage Users", icon: Users },
  { href: "/admin/content", label: "Gallery Content", icon: ImageIcon },
  { href: "/admin/reports", label: "Sales & Reports", icon: BarChart3 },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <DashboardSidebar items={sidebarItems} title="Admin Panel" />
      <div className="pt-16 lg:pl-64">
        <div className="p-4 lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.href}
                  asChild
                  variant="outline"
                  size="sm"
                  className="gap-2 rounded-full whitespace-nowrap"
                >
                  <Link href={item.href}>
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              )
            })}
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="gap-2 rounded-full whitespace-nowrap"
            >
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Home
              </Link>
            </Button>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}
