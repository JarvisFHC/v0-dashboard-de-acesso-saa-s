"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { MetricsCards } from "@/components/dashboard/metrics-cards"
import { DashboardCharts } from "@/components/dashboard/charts"
import { AccessTable } from "@/components/dashboard/access-table"

export default function DashboardPage() {
  return (
    <DashboardLayout breadcrumb={[{ label: "Dashboard" }, { label: "Visão Geral" }]}>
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
    </DashboardLayout>
  )
}
