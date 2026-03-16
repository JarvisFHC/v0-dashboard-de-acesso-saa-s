"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Eye } from "lucide-react"
import { cn } from "@/lib/utils"

interface AccessRecord {
  id: string
  user: {
    name: string
    avatar: string
    initials: string
  }
  type: "Admin" | "User" | "Guest"
  status: "Sucesso" | "Bloqueado"
  ip: string
  dateTime: string
}

const accessRecords: AccessRecord[] = [
  {
    id: "ACC-001",
    user: { name: "João Silva", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=joao", initials: "JS" },
    type: "Admin",
    status: "Sucesso",
    ip: "192.168.1.100",
    dateTime: "16/03/2026 14:32:15"
  },
  {
    id: "ACC-002",
    user: { name: "Maria Santos", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria", initials: "MS" },
    type: "User",
    status: "Sucesso",
    ip: "192.168.1.101",
    dateTime: "16/03/2026 14:28:42"
  },
  {
    id: "ACC-003",
    user: { name: "Carlos Oliveira", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos", initials: "CO" },
    type: "Guest",
    status: "Bloqueado",
    ip: "192.168.1.102",
    dateTime: "16/03/2026 14:25:18"
  },
  {
    id: "ACC-004",
    user: { name: "Ana Costa", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ana", initials: "AC" },
    type: "User",
    status: "Sucesso",
    ip: "192.168.1.103",
    dateTime: "16/03/2026 14:22:56"
  },
  {
    id: "ACC-005",
    user: { name: "Pedro Almeida", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pedro", initials: "PA" },
    type: "Admin",
    status: "Sucesso",
    ip: "192.168.1.104",
    dateTime: "16/03/2026 14:19:33"
  },
  {
    id: "ACC-006",
    user: { name: "Lucia Ferreira", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lucia", initials: "LF" },
    type: "User",
    status: "Bloqueado",
    ip: "192.168.1.105",
    dateTime: "16/03/2026 14:16:09"
  },
  {
    id: "ACC-007",
    user: { name: "Roberto Lima", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=roberto", initials: "RL" },
    type: "Guest",
    status: "Sucesso",
    ip: "192.168.1.106",
    dateTime: "16/03/2026 14:12:45"
  },
  {
    id: "ACC-008",
    user: { name: "Fernanda Souza", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=fernanda", initials: "FS" },
    type: "User",
    status: "Sucesso",
    ip: "192.168.1.107",
    dateTime: "16/03/2026 14:09:21"
  },
  {
    id: "ACC-009",
    user: { name: "Marcos Pereira", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcos", initials: "MP" },
    type: "Admin",
    status: "Sucesso",
    ip: "192.168.1.108",
    dateTime: "16/03/2026 14:05:58"
  },
  {
    id: "ACC-010",
    user: { name: "Paula Rodrigues", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=paula", initials: "PR" },
    type: "User",
    status: "Bloqueado",
    ip: "192.168.1.109",
    dateTime: "16/03/2026 14:02:34"
  }
]

function getTypeBadgeVariant(type: AccessRecord["type"]) {
  switch (type) {
    case "Admin":
      return "default"
    case "User":
      return "secondary"
    case "Guest":
      return "outline"
  }
}

export function AccessTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Últimos Acessos</CardTitle>
        <CardDescription>Registro dos 10 acessos mais recentes ao sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Usuário</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>IP</TableHead>
                <TableHead>Data/Hora</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accessRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    {record.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={record.user.avatar} alt={record.user.name} />
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {record.user.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{record.user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getTypeBadgeVariant(record.type)}>
                      {record.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        record.status === "Sucesso"
                          ? "border-success/50 bg-success/10 text-success"
                          : "border-destructive/50 bg-destructive/10 text-destructive"
                      )}
                    >
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    {record.ip}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {record.dateTime}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                      <span className="sr-only">Ver detalhes</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
