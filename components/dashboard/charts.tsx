"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from "recharts"

// Line chart data - Acessos por Hora (últimas 24h)
const hourlyData = [
  { hour: "00h", acessos: 120 },
  { hour: "02h", acessos: 85 },
  { hour: "04h", acessos: 45 },
  { hour: "06h", acessos: 98 },
  { hour: "08h", acessos: 456 },
  { hour: "10h", acessos: 678 },
  { hour: "12h", acessos: 543 },
  { hour: "14h", acessos: 612 },
  { hour: "16h", acessos: 589 },
  { hour: "18h", acessos: 423 },
  { hour: "20h", acessos: 312 },
  { hour: "22h", acessos: 198 },
]

// Bar chart data - Acessos por Dia (últimos 7 dias)
const dailyData = [
  { day: "Seg", acessos: 4234 },
  { day: "Ter", acessos: 4567 },
  { day: "Qua", acessos: 4123 },
  { day: "Qui", acessos: 4890 },
  { day: "Sex", acessos: 5234 },
  { day: "Sáb", acessos: 3456 },
  { day: "Dom", acessos: 2890 },
]

// Pie chart data - Tipos de Acesso
const accessTypeData = [
  { name: "Admin", value: 1245, color: "oklch(0.45 0.15 250)" },
  { name: "Usuário", value: 5678, color: "oklch(0.55 0.2 250)" },
  { name: "Visitante", value: 2345, color: "oklch(0.65 0.18 250)" },
  { name: "API", value: 1890, color: "oklch(0.75 0.15 250)" },
]

// Area chart data - Usuários Ativos (últimos 30 dias)
const monthlyData = [
  { date: "01", usuarios: 6200 },
  { date: "05", usuarios: 6450 },
  { date: "10", usuarios: 6890 },
  { date: "15", usuarios: 7234 },
  { date: "20", usuarios: 7567 },
  { date: "25", usuarios: 8012 },
  { date: "30", usuarios: 8456 },
]

export function DashboardCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Line Chart - Acessos por Hora */}
      <Card>
        <CardHeader>
          <CardTitle>Acessos por Hora</CardTitle>
          <CardDescription>Últimas 24 horas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 250)" />
                <XAxis 
                  dataKey="hour" 
                  stroke="oklch(0.5 0.02 250)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="oklch(0.5 0.02 250)"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.2 0.025 250)",
                    border: "1px solid oklch(0.3 0.03 250)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)"
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="acessos"
                  stroke="oklch(0.55 0.2 250)"
                  strokeWidth={2}
                  dot={{ fill: "oklch(0.55 0.2 250)", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "oklch(0.55 0.2 250)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Bar Chart - Acessos por Dia */}
      <Card>
        <CardHeader>
          <CardTitle>Acessos por Dia</CardTitle>
          <CardDescription>Últimos 7 dias</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 250)" />
                <XAxis 
                  dataKey="day" 
                  stroke="oklch(0.5 0.02 250)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="oklch(0.5 0.02 250)"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.2 0.025 250)",
                    border: "1px solid oklch(0.3 0.03 250)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)"
                  }}
                />
                <Bar 
                  dataKey="acessos" 
                  fill="oklch(0.55 0.2 250)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Pie Chart - Tipos de Acesso */}
      <Card>
        <CardHeader>
          <CardTitle>Tipos de Acesso</CardTitle>
          <CardDescription>Distribuição por categoria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={accessTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {accessTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.2 0.025 250)",
                    border: "1px solid oklch(0.3 0.03 250)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)"
                  }}
                />
                <Legend 
                  formatter={(value) => <span style={{ color: "oklch(0.7 0.02 250)" }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Area Chart - Usuários Ativos */}
      <Card>
        <CardHeader>
          <CardTitle>Usuários Ativos</CardTitle>
          <CardDescription>Últimos 30 dias</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorUsuarios" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.55 0.2 250)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="oklch(0.55 0.2 250)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 250)" />
                <XAxis 
                  dataKey="date" 
                  stroke="oklch(0.5 0.02 250)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="oklch(0.5 0.02 250)"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.2 0.025 250)",
                    border: "1px solid oklch(0.3 0.03 250)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)"
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="usuarios"
                  stroke="oklch(0.55 0.2 250)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorUsuarios)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
