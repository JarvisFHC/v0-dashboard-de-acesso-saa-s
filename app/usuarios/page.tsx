"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { UserMetrics } from "@/components/usuarios/user-metrics"
import { UserFilters } from "@/components/usuarios/user-filters"
import { UsersTable } from "@/components/usuarios/users-table"
import { UserModal } from "@/components/usuarios/user-modal"
import { DeleteUserDialog } from "@/components/usuarios/delete-user-dialog"
import { ViewUserDialog } from "@/components/usuarios/view-user-dialog"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export interface User {
  id: string
  name: string
  email: string
  role: "Admin" | "Usuário" | "Convidado"
  status: "Ativo" | "Inativo" | "Bloqueado"
  department: string
  lastAccess: string
  createdAt: string
  avatar?: string
}

const mockUsers: User[] = [
  { id: "USR001", name: "Carlos Silva", email: "carlos.silva@empresa.com", role: "Admin", status: "Ativo", department: "TI", lastAccess: "2024-01-15 14:30", createdAt: "2023-01-10", avatar: "carlos" },
  { id: "USR002", name: "Ana Oliveira", email: "ana.oliveira@empresa.com", role: "Usuário", status: "Ativo", department: "RH", lastAccess: "2024-01-15 13:45", createdAt: "2023-02-15", avatar: "ana" },
  { id: "USR003", name: "Pedro Santos", email: "pedro.santos@empresa.com", role: "Usuário", status: "Inativo", department: "Financeiro", lastAccess: "2024-01-10 09:00", createdAt: "2023-03-20", avatar: "pedro" },
  { id: "USR004", name: "Maria Costa", email: "maria.costa@empresa.com", role: "Admin", status: "Ativo", department: "TI", lastAccess: "2024-01-15 12:00", createdAt: "2023-04-05", avatar: "maria" },
  { id: "USR005", name: "João Pereira", email: "joao.pereira@empresa.com", role: "Convidado", status: "Bloqueado", department: "Externo", lastAccess: "2024-01-05 16:30", createdAt: "2023-05-10", avatar: "joao" },
  { id: "USR006", name: "Lucia Fernandes", email: "lucia.fernandes@empresa.com", role: "Usuário", status: "Ativo", department: "Marketing", lastAccess: "2024-01-15 11:15", createdAt: "2023-06-01", avatar: "lucia" },
  { id: "USR007", name: "Roberto Lima", email: "roberto.lima@empresa.com", role: "Usuário", status: "Ativo", department: "Vendas", lastAccess: "2024-01-15 10:00", createdAt: "2023-07-20", avatar: "roberto" },
  { id: "USR008", name: "Fernanda Alves", email: "fernanda.alves@empresa.com", role: "Admin", status: "Ativo", department: "TI", lastAccess: "2024-01-15 09:30", createdAt: "2023-08-15", avatar: "fernanda" },
  { id: "USR009", name: "Ricardo Gomes", email: "ricardo.gomes@empresa.com", role: "Convidado", status: "Inativo", department: "Externo", lastAccess: "2024-01-01 14:00", createdAt: "2023-09-10", avatar: "ricardo" },
  { id: "USR010", name: "Patricia Souza", email: "patricia.souza@empresa.com", role: "Usuário", status: "Ativo", department: "Operações", lastAccess: "2024-01-15 08:45", createdAt: "2023-10-05", avatar: "patricia" },
]

export default function UsuariosPage() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [filteredUsers, setFilteredUsers] = useState<User[]>(mockUsers)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [editMode, setEditMode] = useState(false)

  const handleFilter = (filters: { search: string; role: string; status: string; department: string }) => {
    let result = [...users]
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(
        u => u.name.toLowerCase().includes(searchLower) || 
             u.email.toLowerCase().includes(searchLower) ||
             u.id.toLowerCase().includes(searchLower)
      )
    }
    
    if (filters.role && filters.role !== "all") {
      result = result.filter(u => u.role === filters.role)
    }
    
    if (filters.status && filters.status !== "all") {
      result = result.filter(u => u.status === filters.status)
    }
    
    if (filters.department && filters.department !== "all") {
      result = result.filter(u => u.department === filters.department)
    }
    
    setFilteredUsers(result)
  }

  const handleAddUser = () => {
    setSelectedUser(null)
    setEditMode(false)
    setIsModalOpen(true)
  }

  const handleEditUser = (user: User) => {
    setSelectedUser(user)
    setEditMode(true)
    setIsModalOpen(true)
  }

  const handleViewUser = (user: User) => {
    setSelectedUser(user)
    setIsViewOpen(true)
  }

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user)
    setIsDeleteOpen(true)
  }

  const handleSaveUser = (userData: Partial<User>) => {
    if (editMode && selectedUser) {
      const updatedUsers = users.map(u => 
        u.id === selectedUser.id ? { ...u, ...userData } : u
      )
      setUsers(updatedUsers)
      setFilteredUsers(updatedUsers)
    } else {
      const newUser: User = {
        id: `USR${String(users.length + 1).padStart(3, '0')}`,
        name: userData.name || "",
        email: userData.email || "",
        role: userData.role || "Usuário",
        status: userData.status || "Ativo",
        department: userData.department || "",
        lastAccess: "-",
        createdAt: new Date().toISOString().split('T')[0],
        avatar: userData.name?.split(' ')[0].toLowerCase()
      }
      const updatedUsers = [...users, newUser]
      setUsers(updatedUsers)
      setFilteredUsers(updatedUsers)
    }
    setIsModalOpen(false)
  }

  const handleConfirmDelete = () => {
    if (selectedUser) {
      const updatedUsers = users.filter(u => u.id !== selectedUser.id)
      setUsers(updatedUsers)
      setFilteredUsers(updatedUsers)
    }
    setIsDeleteOpen(false)
    setSelectedUser(null)
  }

  const metrics = {
    total: users.length,
    active: users.filter(u => u.status === "Ativo").length,
    inactive: users.filter(u => u.status === "Inativo").length,
    blocked: users.filter(u => u.status === "Bloqueado").length,
  }

  const departments = [...new Set(users.map(u => u.department))]

  return (
    <DashboardLayout breadcrumb={[{ label: "Dashboard", href: "/" }, { label: "Usuários" }]}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Gerenciar Usuários</h1>
            <p className="text-muted-foreground">Gerencie os usuários e permissões do sistema</p>
          </div>
          <Button onClick={handleAddUser} className="gap-2">
            <Plus className="h-4 w-4" />
            Novo Usuário
          </Button>
        </div>

        {/* Metrics */}
        <UserMetrics metrics={metrics} />

        {/* Filters */}
        <UserFilters onFilter={handleFilter} departments={departments} />

        {/* Table */}
        <UsersTable
          users={filteredUsers}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
          onView={handleViewUser}
        />

        {/* Modals */}
        <UserModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          user={selectedUser}
          editMode={editMode}
          onSave={handleSaveUser}
          departments={departments}
        />

        <DeleteUserDialog
          open={isDeleteOpen}
          onOpenChange={setIsDeleteOpen}
          user={selectedUser}
          onConfirm={handleConfirmDelete}
        />

        <ViewUserDialog
          open={isViewOpen}
          onOpenChange={setIsViewOpen}
          user={selectedUser}
        />
      </div>
    </DashboardLayout>
  )
}
