"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { MetricsCards } from "@/components/dashboard/metrics-cards"
import { DashboardCharts } from "@/components/dashboard/charts"
import { AccessTable } from "@/components/dashboard/access-table"

export default function DashboardPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileMenuOpen}
        onMobileToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
      />

      <Header sidebarCollapsed={sidebarCollapsed} />

      <main
        className={cn(
          "min-h-[calc(100vh-4rem)] p-4 transition-all duration-300 lg:p-8",
          sidebarCollapsed ? "lg:ml-20" : "lg:ml-[280px]"
        )}
      >
        {/* Welcome section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
            Bem-vindo, Fabiano!
          </h1>
          <p className="mt-1 text-muted-foreground">
            Aqui está o resumo das atividades de acesso do seu sistema.
          </p>
        </div>

        {/* Metrics Cards */}
        <section className="mb-8">
          <MetricsCards />
        </section>

        {/* Charts */}
        <section className="mb-8">
          <DashboardCharts />
        </section>

        {/* Access Table */}
        <section>
          <AccessTable />
        </section>
      </main>
    </div>
  )
}
