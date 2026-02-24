"use client"

import { Users, ImageIcon, DollarSign, TrendingUp } from "lucide-react"
import { StatsCard } from "@/components/stats-card"
import { AnimatedSection } from "@/components/animated-section"
import { monthlyRevenue } from "@/lib/data"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const userDistribution = [
  { name: "Visitors", value: 420, color: "var(--primary)" },
  { name: "Artists", value: 85, color: "var(--accent)" },
  { name: "Curators", value: 12, color: "var(--chart-3)" },
  { name: "Admins", value: 3, color: "var(--chart-4)" },
]

export default function AdminDashboard() {
  return (
    <div className="p-6 lg:p-8">
      <AnimatedSection>
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Platform overview and analytics
        </p>
      </AnimatedSection>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Users"
          value={520}
          icon={Users}
          trend="+32 this month"
          delay={0}
        />
        <StatsCard
          title="Total Artworks"
          value={296}
          icon={ImageIcon}
          trend="+18 this month"
          delay={0.1}
        />
        <StatsCard
          title="Total Sales"
          value={148}
          icon={DollarSign}
          trend="+12 this month"
          delay={0.2}
        />
        <StatsCard
          title="Revenue"
          value="$124.8K"
          icon={TrendingUp}
          trend="+22% from last month"
          delay={0.3}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <AnimatedSection delay={0.2} className="xl:col-span-2">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              Revenue Trend
            </h2>
            <p className="text-sm text-muted-foreground">
              Monthly revenue over the last 6 months
            </p>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenue}>
                  <defs>
                    <linearGradient
                      id="colorRevenue"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="var(--primary)"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="var(--primary)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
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
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--primary)"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              User Distribution
            </h2>
            <p className="text-sm text-muted-foreground">By role</p>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {userDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                      color: "var(--foreground)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              {userDistribution.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
