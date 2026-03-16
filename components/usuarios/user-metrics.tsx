"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, UserCheck, UserX, ShieldOff } from "lucide-react"

interface UserMetricsProps {
  metrics: {
    total: number
    active: number
    inactive: number
    blocked: number
  }
}

export function UserMetrics({ metrics }: UserMetricsProps) {
  const cards = [
    {
      label: "Total de Usuários",
      value: metrics.total,
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Usuários Ativos",
      value: metrics.active,
      icon: UserCheck,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Usuários Inativos",
      value: metrics.inactive,
      icon: UserX,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Usuários Bloqueados",
      value: metrics.blocked,
      icon: ShieldOff,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{card.value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${card.bgColor}`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
