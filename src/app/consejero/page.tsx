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
  Bell,
  Settings,
  BarChart3,
  Activity,
  FileText,
  Video,
  MessageCircle,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function CounselorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const weeklySessionsData = [
    { day: "Lun", sesiones: 6, completadas: 5 },
    { day: "Mar", sesiones: 8, completadas: 7 },
    { day: "Mié", sesiones: 5, completadas: 5 },
    { day: "Jue", sesiones: 7, completadas: 6 },
    { day: "Vie", sesiones: 6, completadas: 6 },
  ];

  const sessionTypeData = [
    { name: "Individual", value: 45, color: "#FF8C42" },
    { name: "Grupal", value: 30, color: "#FFD93D" },
    { name: "Familiar", value: 15, color: "#4ade80" },
    { name: "Talleres", value: 10, color: "#60a5fa" },
  ];

  const myPatients = [
    {
      id: 1,
      name: "Paciente #001",
      status: "Activo",
      phase: "Fase 2",
      nextSession: "Hoy 10:00 AM",
      progress: 75,
    },
    {
      id: 2,
      name: "Paciente #002",
      status: "Activo",
      phase: "Fase 3",
      nextSession: "Mañana 2:00 PM",
      progress: 90,
    },
    {
      id: 3,
      name: "Paciente #003",
      status: "Activo",
      phase: "Fase 1",
      nextSession: "Miércoles 11:00 AM",
      progress: 45,
    },
    {
      id: 4,
      name: "Paciente #004",
      status: "En Espera",
      phase: "Evaluación",
      nextSession: "Sin programar",
      progress: 20,
    },
    {
      id: 5,
      name: "Paciente #005",
      status: "Activo",
      phase: "Fase 2",
      nextSession: "Jueves 4:00 PM",
      progress: 65,
    },
  ];

  const todaySessions = [
    {
      id: 1,
      patient: "Paciente #001",
      type: "Individual",
      time: "10:00 AM",
      duration: "60 min",
      status: "scheduled",
    },
    {
      id: 2,
      patient: "Paciente #007",
      type: "Familiar",
      time: "11:30 AM",
      duration: "90 min",
      status: "scheduled",
    },
    {
      id: 3,
      patient: "Grupo A",
      type: "Grupal",
      time: "2:00 PM",
      duration: "120 min",
      status: "scheduled",
    },
    {
      id: 4,
      patient: "Paciente #012",
      type: "Individual",
      time: "4:00 PM",
      duration: "60 min",
      status: "scheduled",
    },
  ];

  const recentNotes = [
    {
      id: 1,
      patient: "Paciente #002",
      date: "Hace 2 horas",
      excerpt:
        "Progreso notable en manejo de ansiedad. Continuar con técnicas de respiración...",
    },
    {
      id: 2,
      patient: "Paciente #001",
      date: "Hace 5 horas",
      excerpt:
        "Primera sesión familiar exitosa. Buena comunicación entre los miembros...",
    },
    {
      id: 3,
      patient: "Paciente #005",
      date: "Ayer",
      excerpt:
        "Momento de crisis superado. Utilizó estrategias de afrontamiento aprendidas...",
    },
  ];

  const stats = [
    {
      label: "Mis Pacientes",
      value: "18",
      change: "+2 este mes",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Sesiones Hoy",
      value: "4",
      change: "2 completadas",
      icon: <Calendar className="w-6 h-6" />,
      color: "from-orange-500 to-yellow-500",
    },
    {
      label: "Tasa de Asistencia",
      value: "92%",
      change: "+5% vs anterior",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Horas esta semana",
      value: "32",
      change: "8 horas restantes",
      icon: <Clock className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-zinc-900/50 backdrop-blur-xl border-r border-orange-500/20 p-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <h2 className="font-bold text-sm">Rehabilitando</h2>
            <p className="text-xs text-zinc-400">Consejero</p>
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
              label: "Mis Pacientes",
            },
            {
              id: "sessions",
              icon: <Calendar className="w-5 h-5" />,
              label: "Sesiones",
            },
            {
              id: "notes",
              icon: <FileText className="w-5 h-5" />,
              label: "Notas",
            },
            {
              id: "messages",
              icon: <MessageCircle className="w-5 h-5" />,
              label: "Mensajes",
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
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-xl">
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
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Panel de Consejería
              </span>
            </h1>
            <p className="text-zinc-400">Bienvenida, Dra. María García</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-3 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-xl hover:border-orange-500/50 transition-all">
              <Bell className="w-5 h-5 text-zinc-400" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                3
              </span>
            </button>
            <div className="flex items-center gap-3 p-2 pr-4 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center">
                <span className="font-bold">MG</span>
              </div>
              <div>
                <p className="text-sm font-semibold">Dra. García</p>
                <p className="text-xs text-zinc-400">Consejera</p>
              </div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-20`}
                >
                  <div className="text-white">{stat.icon}</div>
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-zinc-400 text-sm mb-1">{stat.label}</p>
              <p className="text-green-400 text-xs">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-400" />
              Sesiones Esta Semana
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklySessionsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="day" stroke="#71717a" />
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
                  dataKey="sesiones"
                  stroke="#10b981"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="completadas"
                  stroke="#4ade80"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-400" />
              Tipos de Sesión
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sessionTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sessionTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {sessionTypeData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-zinc-400">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Sessions */}
        <div className="mb-8 p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-400" />
              Sesiones de Hoy
            </h3>
            <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-green-500/30 transition-all">
              <Plus className="w-4 h-4 inline mr-1" />
              Nueva Sesión
            </button>
          </div>

          <div className="space-y-3">
            {todaySessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 bg-zinc-800/50 border border-zinc-700 rounded-xl hover:border-green-500/50 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{session.patient}</h4>
                    <p className="text-sm text-zinc-400">
                      {session.type} • {session.duration}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-400">
                      {session.time}
                    </p>
                    <p className="text-xs text-zinc-500">Programada</p>
                  </div>
                  <button className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-xl transition-all">
                    <Video className="w-5 h-5 text-green-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Patients and Recent Notes */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-green-400" />
                Mis Pacientes
              </h3>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Buscar..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-3 py-2 bg-zinc-800 border border-zinc-700 rounded-xl text-sm text-white placeholder-zinc-500 focus:border-green-500 focus:outline-none"
                  />
                </div>
                <button className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-xl hover:border-green-500 transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {myPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center justify-between p-4 bg-zinc-800/50 border border-zinc-700 rounded-xl hover:border-green-500/50 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center text-sm font-bold">
                      {patient.name.slice(-3)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{patient.name}</h4>
                      <p className="text-sm text-zinc-400">
                        {patient.phase} • {patient.nextSession}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          patient.status === "Activo"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-yellow-500/20 text-yellow-400"
                        }`}
                      >
                        {patient.status}
                      </span>
                      <div className="mt-2">
                        <div className="w-24 h-2 bg-zinc-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                            style={{ width: `${patient.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-zinc-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-green-400" />
              Notas Recientes
            </h3>
            <div className="space-y-4">
              {recentNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 bg-zinc-800/50 border border-zinc-700 rounded-xl hover:border-green-500/50 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-semibold text-sm">
                      {note.patient}
                    </span>
                    <span className="text-xs text-zinc-500">{note.date}</span>
                  </div>
                  <p className="text-sm text-zinc-400 line-clamp-2">
                    {note.excerpt}
                  </p>
                </div>
              ))}
              <button className="w-full py-3 border-2 border-dashed border-zinc-700 rounded-xl text-zinc-400 hover:border-green-500 hover:text-green-400 transition-all">
                Ver Todas las Notas
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
