"use client"

import Link from "next/link"
import { Upload, ImageIcon, Eye, DollarSign, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatsCard } from "@/components/stats-card"
import { AnimatedSection } from "@/components/animated-section"
import { monthlyRevenue } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export default function ArtistDashboard() {
  return (
    <div className="p-6 lg:p-8">
      <AnimatedSection>
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Artist Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back, Elena. Here is your overview.
        </p>
      </AnimatedSection>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Uploads"
          value={24}
          icon={ImageIcon}
          trend="+3 this month"
          delay={0}
        />
        <StatsCard
          title="Total Sales"
          value={12}
          icon={DollarSign}
          trend="+2 this month"
          delay={0.1}
        />
        <StatsCard
          title="Total Views"
          value="8.4K"
          icon={Eye}
          trend="+18% from last month"
          delay={0.2}
        />
        <StatsCard
          title="Revenue"
          value="$24.8K"
          icon={TrendingUp}
          trend="+12% from last month"
          delay={0.3}
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button asChild className="gap-2 rounded-full">
          <Link href="/artist/upload">
            <Upload className="h-4 w-4" />
            Upload Artwork
          </Link>
        </Button>
        <Button asChild variant="outline" className="gap-2 rounded-full">
          <Link href="/artist/manage">
            <ImageIcon className="h-4 w-4" />
            Manage Artworks
          </Link>
        </Button>
      </div>

      <AnimatedSection delay={0.2} className="mt-8">
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-serif text-xl font-semibold text-foreground">
            Earnings Summary
          </h2>
          <p className="text-sm text-muted-foreground">
            Revenue over the last 6 months
          </p>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenue}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="month"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    color: "var(--foreground)",
                  }}
                />
                <Bar
                  dataKey="revenue"
                  fill="var(--primary)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
