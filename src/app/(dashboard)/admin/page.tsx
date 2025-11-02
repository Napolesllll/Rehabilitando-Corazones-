"use client";

import React, { useState } from "react";
import {
  Users,
  Calendar,
  TrendingUp,
  Heart,
  AlertCircle,
  Phone,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Clock,
  CheckCircle,
  XCircle,
  Bell,
  Settings,
  BarChart3,
  Activity,
  UserPlus,
  FileText,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const monthlyData = [
    { name: "Ene", pacientes: 45, sesiones: 180, exitos: 38 },
    { name: "Feb", pacientes: 52, sesiones: 208, exitos: 44 },
    { name: "Mar", pacientes: 48, sesiones: 192, exitos: 41 },
    { name: "Abr", pacientes: 61, sesiones: 244, exitos: 52 },
    { name: "May", pacientes: 55, sesiones: 220, exitos: 48 },
    { name: "Jun", pacientes: 67, sesiones: 268, exitos: 59 },
  ];

  const statusData = [
    { name: "Activos", value: 67, color: "#4ade80" },
    { name: "En Espera", value: 12, color: "#fbbf24" },
    { name: "Graduados", value: 45, color: "#FF8C42" },
  ];

  const patients = [
    {
      id: 1,
      name: "Paciente #001",
      status: "Activo",
      phase: "Fase 2",
      sessions: 24,
      sobriety: 45,
      lastSession: "2 días",
    },
    {
      id: 2,
      name: "Paciente #002",
      status: "Activo",
      phase: "Fase 3",
      sessions: 36,
      sobriety: 89,
      lastSession: "1 día",
    },
    {
      id: 3,
      name: "Paciente #003",
      status: "En Espera",
      phase: "Evaluación",
      sessions: 2,
      sobriety: 7,
      lastSession: "5 días",
    },
    {
      id: 4,
      name: "Paciente #004",
      status: "Activo",
      phase: "Fase 1",
      sessions: 12,
      sobriety: 23,
      lastSession: "Hoy",
    },
    {
      id: 5,
      name: "Paciente #005",
      status: "Graduado",
      phase: "Completado",
      sessions: 48,
      sobriety: 365,
      lastSession: "30 días",
    },
  ];

  const upcomingSessions = [
    {
      id: 1,
      patient: "Paciente #002",
      type: "Individual",
      time: "10:00 AM",
      counselor: "Dr. García",
    },
    {
      id: 2,
      patient: "Paciente #004",
      type: "Grupal",
      time: "02:00 PM",
      counselor: "Dra. Martínez",
    },
    {
      id: 3,
      patient: "Paciente #001",
      type: "Familiar",
      time: "04:00 PM",
      counselor: "Lic. López",
    },
  ];

  const alerts = [
    {
      id: 1,
      type: "crisis",
      message: "Llamada de emergencia - Paciente #007",
      time: "15 min",
    },
    {
      id: 2,
      type: "warning",
      message: "Sesión perdida - Paciente #003",
      time: "2 horas",
    },
    {
      id: 3,
      type: "success",
      message: "30 días de sobriedad - Paciente #012",
      time: "3 horas",
    },
  ];

  const stats = [
    {
      label: "Pacientes Activos",
      value: "67",
      change: "+12%",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-500 to-yellow-500",
    },
    {
      label: "Sesiones Hoy",
      value: "24",
      change: "+8%",
      icon: <Calendar className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Tasa de Éxito",
      value: "94%",
      change: "+2%",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Llamadas de Crisis",
      value: "3",
      change: "-15%",
      icon: <Phone className="w-6 h-6" />,
      color: "from-red-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-zinc-900/50 backdrop-blur-xl border-r border-orange-500/20 p-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center">
            <Heart className="w-5 h-5 text-red-600 fill-red-600" />
          </div>
          <div>
            <h2 className="font-bold text-sm">Rehabilitando</h2>
            <p className="text-xs text-zinc-400">Corazones</p>
          </div>
        </div>

        <nav className="space-y-2">
          {[
            {
              id: "overview",
              icon: <BarChart3 className="w-5 h-5" />,
              label: "Resumen",
            },
            {
              id: "patients",
              icon: <Users className="w-5 h-5" />,
              label: "Pacientes",
            },
            {
              id: "sessions",
              icon: <Calendar className="w-5 h-5" />,
              label: "Sesiones",
            },
            {
              id: "reports",
              icon: <FileText className="w-5 h-5" />,
              label: "Reportes",
            },
            {
              id: "settings",
              icon: <Settings className="w-5 h-5" />,
              label: "Configuración",
            },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg shadow-orange-500/30"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold mb-1">Línea de Crisis</p>
                <p className="text-xs text-zinc-400 mb-2">Disponible 24/7</p>
                <a
                  href="tel:300000000"
                  className="text-xs text-orange-400 hover:text-orange-300"
                >
                  300-XXX-XXXX
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Panel Administrativo
              </span>
            </h1>
            <p className="text-zinc-400">
              Bienvenido de vuelta, Dr. Administrador
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-3 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-xl hover:border-orange-500/50 transition-all">
              <Bell className="w-5 h-5 text-zinc-400" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                {alerts.length}
              </span>
            </button>
            <div className="flex items-center gap-3 p-2 pr-4 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center">
                <span className="font-bold">DA</span>
              </div>
              <div>
                <p className="text-sm font-semibold">Dr. Admin</p>
                <p className="text-xs text-zinc-400">Administrador</p>
              </div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/20"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-20`}
                >
                  <div className="text-white">{stat.icon}</div>
                </div>
                <span
                  className={`text-sm font-semibold ${
                    stat.change.startsWith("+")
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-zinc-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-orange-400" />
              Tendencias Mensuales
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="name" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    border: "1px solid rgba(255, 140, 66, 0.3)",
                    borderRadius: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="pacientes"
                  stroke="#FF8C42"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="exitos"
                  stroke="#4ade80"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-orange-400" />
              Estado de Pacientes
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {statusData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-zinc-400">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="mb-8 p-6 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-2xl">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-orange-400" />
            Alertas Recientes
          </h3>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between p-4 bg-zinc-900/50 backdrop-blur-sm rounded-xl hover:bg-zinc-900 transition-all"
              >
                <div className="flex items-center gap-3">
                  {alert.type === "crisis" && (
                    <AlertCircle className="w-5 h-5 text-red-400" />
                  )}
                  {alert.type === "warning" && (
                    <AlertCircle className="w-5 h-5 text-yellow-400" />
                  )}
                  {alert.type === "success" && (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  )}
                  <span className="text-sm">{alert.message}</span>
                </div>
                <span className="text-xs text-zinc-500">Hace {alert.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Patients Table and Sessions */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-400" />
                Pacientes Recientes
              </h3>
              <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all">
                <Plus className="w-4 h-4 inline mr-1" />
                Nuevo Paciente
              </button>
            </div>

            <div className="mb-4 flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Buscar paciente..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none transition-colors"
                />
              </div>
              <button className="px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-xl hover:border-orange-500 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-800">
                    <th className="text-left py-3 px-2 text-sm font-semibold text-zinc-400">
                      Paciente
                    </th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-zinc-400">
                      Estado
                    </th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-zinc-400">
                      Fase
                    </th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-zinc-400">
                      Sesiones
                    </th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-zinc-400">
                      Sobriedad
                    </th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-zinc-400">
                      Última
                    </th>
                    <th className="py-3 px-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr
                      key={patient.id}
                      className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center text-sm font-bold">
                            {patient.name.slice(-3)}
                          </div>
                          <span className="font-medium">{patient.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            patient.status === "Activo"
                              ? "bg-green-500/20 text-green-400"
                              : patient.status === "En Espera"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-orange-500/20 text-orange-400"
                          }`}
                        >
                          {patient.status}
                        </span>
                      </td>
                      <td className="py-4 px-2 text-zinc-400">
                        {patient.phase}
                      </td>
                      <td className="py-4 px-2 text-zinc-400">
                        {patient.sessions}
                      </td>
                      <td className="py-4 px-2">
                        <span className="text-orange-400 font-semibold">
                          {patient.sobriety} días
                        </span>
                      </td>
                      <td className="py-4 px-2 text-zinc-400 text-sm">
                        {patient.lastSession}
                      </td>
                      <td className="py-4 px-2">
                        <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-zinc-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-400" />
              Sesiones de Hoy
            </h3>
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="p-4 bg-zinc-800/50 border border-zinc-700 rounded-xl hover:border-orange-500/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-semibold text-sm">
                      {session.patient}
                    </span>
                    <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                      {session.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <Clock className="w-4 h-4" />
                    {session.time}
                  </div>
                  <div className="mt-2 text-xs text-zinc-500">
                    Con: {session.counselor}
                  </div>
                </div>
              ))}
              <button className="w-full py-3 border-2 border-dashed border-zinc-700 rounded-xl text-zinc-400 hover:border-orange-500 hover:text-orange-400 transition-all">
                + Agendar Nueva Sesión
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
