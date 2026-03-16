"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Users,
  Key,
  Shield,
  CheckCircle,
  Clock,
  Smartphone,
  AlertTriangle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface MetricCard {
  title: string
  value: string
  change: string
  changeType: "positive" | "negative" | "neutral"
  icon: React.ElementType
}

const metrics: MetricCard[] = [
  {
    title: "Total de Acessos",
    value: "156.789",
    change: "+18,2%",
    changeType: "positive",
    icon: Activity
  },
  {
    title: "Usuários Ativos",
    value: "8.456",
    change: "+12,5%",
    changeType: "positive",
    icon: Users
  },
  {
    title: "Acessos Hoje",
    value: "3.245",
    change: "+5,8%",
    changeType: "positive",
    icon: Key
  },
  {
    title: "Acessos Bloqueados",
    value: "89",
    change: "-15,3%",
    changeType: "positive",
    icon: Shield
  },
  {
    title: "Taxa de Sucesso",
    value: "98,2%",
    change: "+2,1%",
    changeType: "positive",
    icon: CheckCircle
  },
  {
    title: "Tempo Médio",
    value: "2,3s",
    change: "-0,5s",
    changeType: "positive",
    icon: Clock
  },
  {
    title: "Dispositivos Ativos",
    value: "4.567",
    change: "+8,9%",
    changeType: "positive",
    icon: Smartphone
  },
  {
    title: "Alertas Pendentes",
    value: "12",
    change: "+3",
    changeType: "negative",
    icon: AlertTriangle
  }
]

export function MetricsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
            <div className="rounded-lg bg-primary/10 p-2">
              <metric.icon className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{metric.value}</div>
            <div className="mt-1 flex items-center gap-1 text-xs">
              {metric.changeType === "positive" ? (
                <ArrowUpRight className="h-3 w-3 text-success" />
              ) : metric.changeType === "negative" ? (
                <ArrowDownRight className="h-3 w-3 text-destructive" />
              ) : null}
              <span
                className={cn(
                  metric.changeType === "positive" && "text-success",
                  metric.changeType === "negative" && "text-destructive"
                )}
              >
                {metric.change}
              </span>
              <span className="text-muted-foreground">vs. mês anterior</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
