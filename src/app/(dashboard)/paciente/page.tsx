"use client";
import React, { useState } from "react";
import {
  Heart,
  Trophy,
  Calendar,
  BookOpen,
  MessageCircle,
  Target,
  TrendingUp,
  Smile,
  Meh,
  Frown,
  Flame,
  Shield,
  Phone,
  CheckCircle,
  Circle,
  Lock,
  Award,
  Star,
  ChevronRight,
  Clock,
  Users,
  Music,
  Video,
  FileText,
  Sparkles,
  AlertCircle,
  Send,
  ThumbsUp,
  MoreVertical,
  Filter,
  Search,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function PatientPortal() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [journalEntry, setJournalEntry] = useState("");
  const [currentMood, setCurrentMood] = useState(5);
  const [cravingLevel, setCravingLevel] = useState(2);
  const [communityPost, setCommunityPost] = useState("");
  const [filterResources, setFilterResources] = useState("");
  const [searchCommunity, setSearchCommunity] = useState("");

  // Mock data (base)
  const sobrietyDays = 127;
  const nextMilestone = 180;
  const progressPercent = Math.min(
    100,
    Math.round((sobrietyDays / nextMilestone) * 100)
  );

  const weeklyProgress = [
    { day: "Lun", mood: 7, craving: 3 },
    { day: "Mar", mood: 8, craving: 2 },
    { day: "Mié", mood: 6, craving: 4 },
    { day: "Jue", mood: 8, craving: 2 },
    { day: "Vie", mood: 9, craving: 1 },
    { day: "Sáb", mood: 7, craving: 2 },
    { day: "Dom", mood: 8, craving: 1 },
  ];

  const initialGoals = [
    {
      id: 1,
      title: "90 días de sobriedad",
      completed: true,
      date: "15 Ago 2024",
    },
    {
      id: 2,
      title: "Completar terapia familiar",
      completed: true,
      date: "22 Sep 2024",
    },
    {
      id: 3,
      title: "Asistir a 20 sesiones grupales",
      completed: false,
      progress: 16,
    },
    {
      id: 4,
      title: "180 días de sobriedad",
      completed: false,
      progress: sobrietyDays,
    },
    {
      id: 5,
      title: "Programa de ejercicio diario",
      completed: false,
      progress: 8,
    },
  ];

  const initialAchievements = [
    {
      id: 1,
      title: "Primer día",
      icon: <Star className="w-6 h-6" />,
      unlocked: true,
    },
    {
      id: 2,
      title: "7 días",
      icon: <Flame className="w-6 h-6" />,
      unlocked: true,
    },
    {
      id: 3,
      title: "30 días",
      icon: <Trophy className="w-6 h-6" />,
      unlocked: true,
    },
    {
      id: 4,
      title: "90 días",
      icon: <Award className="w-6 h-6" />,
      unlocked: true,
    },
    {
      id: 5,
      title: "180 días",
      icon: <Shield className="w-6 h-6" />,
      unlocked: sobrietyDays >= 180,
    },
  ];

  const upcomingSessions = [
    {
      id: 1,
      type: "Terapia Individual",
      counselor: "Dra. Martínez",
      date: "Mañana",
      time: "10:00 AM",
    },
    {
      id: 2,
      type: "Sesión Grupal",
      counselor: "Grupo A",
      date: "Miércoles",
      time: "03:00 PM",
    },
    {
      id: 3,
      type: "Taller de Meditación",
      counselor: "Lic. López",
      date: "Viernes",
      time: "05:00 PM",
    },
  ];

  const initialResources = [
    {
      id: 1,
      title: "Manejo de Ansiedad",
      type: "video",
      duration: "12 min",
      category: "Mental",
    },
    {
      id: 2,
      title: "Técnicas de Respiración",
      type: "audio",
      duration: "8 min",
      category: "Meditación",
    },
    {
      id: 3,
      title: "Prevención de Recaídas",
      type: "article",
      duration: "5 min",
      category: "Educación",
    },
    {
      id: 4,
      title: "Ejercicios de Mindfulness",
      type: "exercise",
      duration: "15 min",
      category: "Práctica",
    },
  ];

  const initialCommunityMessages = [
    {
      id: 1,
      user: "Compañero A",
      message: "Gran día hoy! Celebrando 60 días 🎉",
      time: "2h",
      likes: 12,
      liked: false,
    },
    {
      id: 2,
      user: "Compañero B",
      message: "Alguien tiene tips para dormir mejor?",
      time: "4h",
      likes: 8,
      liked: true,
    },
    {
      id: 3,
      user: "Compañero C",
      message: "Gracias por todo el apoyo del grupo ❤️",
      time: "6h",
      likes: 15,
      liked: false,
    },
    {
      id: 4,
      user: "Compañero D",
      message: "Primera semana completa! Gracias a todos por el apoyo",
      time: "8h",
      likes: 20,
      liked: true,
    },
    {
      id: 5,
      user: "Compañero E",
      message: "Hoy fue difícil pero lo logré. Un día a la vez 💪",
      time: "12h",
      likes: 18,
      liked: false,
    },
  ];

  const initialJournalEntries = [
    {
      id: 1,
      date: "Hace 1 día",
      mood: "happy",
      craving: 2,
      excerpt:
        "Hoy fue un buen día. Asistí a mi sesión grupal y me sentí muy apoyado. Hablé sobre mis miedos y el grupo me escuchó sin juzgar...",
    },
    {
      id: 2,
      date: "Hace 2 días",
      mood: "neutral",
      craving: 4,
      excerpt:
        "Día desafiante. Tuve algunos pensamientos difíciles pero usé las técnicas de respiración que aprendí. Me ayudaron mucho...",
    },
    {
      id: 3,
      date: "Hace 3 días",
      mood: "happy",
      craving: 1,
      excerpt:
        "Celebré una semana más con mi familia. Fue hermoso ver su apoyo y sentir que estoy recuperando su confianza poco a poco...",
    },
  ];

  const moodOptions = [
    {
      value: 1,
      icon: <Frown className="w-6 h-6" />,
      label: "Muy mal",
      color: "text-red-500",
    },
    {
      value: 3,
      icon: <Meh className="w-6 h-6" />,
      label: "Regular",
      color: "text-yellow-500",
    },
    {
      value: 5,
      icon: <Smile className="w-6 h-6" />,
      label: "Bien",
      color: "text-green-500",
    },
    {
      value: 7,
      icon: <Smile className="w-6 h-6" />,
      label: "Muy bien",
      color: "text-emerald-500",
    },
    {
      value: 10,
      icon: <Sparkles className="w-6 h-6" />,
      label: "Excelente",
      color: "text-orange-400",
    },
  ];

  // Local mutable state for lists (so UI updates)
  const [goals, setGoals] = useState(initialGoals);
  const [achievements, setAchievements] = useState(initialAchievements);
  const [resources, setResources] = useState(initialResources);
  const [communityMessages, setCommunityMessages] = useState(
    initialCommunityMessages
  );
  const [journalEntries, setJournalEntries] = useState(initialJournalEntries);

  // Helpers
  const parseGoalTotal = (title) => {
    const match = title.match(/\d+/);
    return match ? Number(match[0]) : 20;
  };

  // Actions
  const handleSaveJournal = () => {
    if (!journalEntry.trim()) return;
    const newEntry = {
      id: Date.now(),
      date: "Hoy",
      mood: currentMood >= 7 ? "happy" : currentMood >= 3 ? "neutral" : "sad",
      craving: cravingLevel,
      excerpt:
        journalEntry.length > 220
          ? journalEntry.slice(0, 217) + "..."
          : journalEntry,
    };
    setJournalEntries((prev) => [newEntry, ...prev]);
    console.log("Guardando entrada del diario:", newEntry);
    alert("¡Entrada guardada exitosamente!");
    setJournalEntry("");
    setCurrentMood(5);
    setCravingLevel(2);
    // Optionally unlock achievements based on sobrietyDays (example)
    if (sobrietyDays >= 180) {
      setAchievements((prev) =>
        prev.map((a) => (a.id === 5 ? { ...a, unlocked: true } : a))
      );
    }
  };

  const handlePostCommunity = () => {
    if (!communityPost.trim()) return;
    const newMsg = {
      id: Date.now(),
      user: "Tú",
      message: communityPost,
      time: "Ahora",
      likes: 0,
      liked: false,
    };
    setCommunityMessages((prev) => [newMsg, ...prev]);
    setCommunityPost("");
    alert("¡Mensaje publicado en la comunidad!");
  };

  const toggleLike = (id) => {
    setCommunityMessages((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (m.liked)
          return { ...m, liked: false, likes: Math.max(0, m.likes - 1) };
        return { ...m, liked: true, likes: m.likes + 1 };
      })
    );
  };

  const handleResourceOpen = (res) => {
    // Aquí normalmente abrirías un modal o reproducirías el recurso.
    // Por ahora mostramos un alert y registramos en consola.
    alert(
      `Abriendo recurso: ${res.title} (${res.type}) — duración: ${res.duration}`
    );
    console.log("Abrir recurso", res);
  };

  const filteredResources = resources.filter(
    (r) =>
      r.title.toLowerCase().includes(filterResources.toLowerCase()) ||
      r.category.toLowerCase().includes(filterResources.toLowerCase())
  );

  const filteredCommunity = communityMessages.filter(
    (m) =>
      m.message.toLowerCase().includes(searchCommunity.toLowerCase()) ||
      m.user.toLowerCase().includes(searchCommunity.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-900/80 backdrop-blur-xl border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center">
                <Heart className="w-5 h-5 text-red-600 fill-red-600" />
              </div>
              <div>
                <h2 className="font-bold">Mi Progreso</h2>
                <p className="text-xs text-zinc-400">Rehabilitando Corazones</p>
              </div>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/30 transition-all">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-semibold">Línea de Crisis</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 px-6 pb-12 max-w-7xl mx-auto">
        {/* Hero Stats */}
        <div className="mb-8 grid md:grid-cols-3 gap-6">
          {/* Sobriety Counter */}
          <div className="md:col-span-2 relative overflow-hidden p-8 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-500/30 rounded-3xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,140,66,0.2),transparent_70%)]"></div>
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-zinc-400 mb-2">Días de Sobriedad</p>
                  <div className="flex items-end gap-2">
                    <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                      {sobrietyDays}
                    </h1>
                    <span className="text-2xl text-zinc-400 mb-2">días</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-2xl flex items-center justify-center">
                    <Flame className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-zinc-400">
                    Progreso al siguiente logro
                  </span>
                  <span className="text-orange-400 font-semibold">
                    {nextMilestone - sobrietyDays} días restantes
                  </span>
                </div>
                <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full transition-all duration-1000"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span>Meta: 180 días (6 meses)</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <Calendar className="w-5 h-5 text-orange-400" />
                <span className="text-2xl font-bold">36</span>
              </div>
              <p className="text-sm text-zinc-400">Sesiones Completadas</p>
            </div>

            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-5 h-5 text-green-400" />
                <span className="text-2xl font-bold">5/7</span>
              </div>
              <p className="text-sm text-zinc-400">Objetivos Activos</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8 flex gap-2 p-2 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl overflow-x-auto">
          {[
            {
              id: "dashboard",
              label: "Resumen",
              icon: <TrendingUp className="w-4 h-4" />,
            },
            {
              id: "journal",
              label: "Mi Diario",
              icon: <BookOpen className="w-4 h-4" />,
            },
            {
              id: "goals",
              label: "Objetivos",
              icon: <Target className="w-4 h-4" />,
            },
            {
              id: "resources",
              label: "Recursos",
              icon: <FileText className="w-4 h-4" />,
            },
            {
              id: "community",
              label: "Comunidad",
              icon: <MessageCircle className="w-4 h-4" />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Progress Chart */}
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <h3 className="text-xl font-bold mb-6">
                Tu Progreso Esta Semana
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={weeklyProgress}>
                  <defs>
                    <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient
                      id="colorCraving"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#f87171" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                    </linearGradient>
                  </defs>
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
                  <Area
                    type="monotone"
                    dataKey="mood"
                    stroke="#4ade80"
                    fillOpacity={1}
                    fill="url(#colorMood)"
                  />
                  <Area
                    type="monotone"
                    dataKey="craving"
                    stroke="#f87171"
                    fillOpacity={1}
                    fill="url(#colorCraving)"
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-8 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-sm text-zinc-400">Estado de ánimo</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span className="text-sm text-zinc-400">
                    Nivel de ansiedad
                  </span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <h3 className="text-xl font-bold mb-6">Logros Desbloqueados</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`relative p-6 rounded-2xl text-center transition-all ${
                      achievement.unlocked
                        ? "bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-500/30"
                        : "bg-zinc-800/30 border border-zinc-700"
                    }`}
                  >
                    {!achievement.unlocked && (
                      <div className="absolute inset-0 bg-zinc-900/50 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        <Lock className="w-6 h-6 text-zinc-600" />
                      </div>
                    )}
                    <div
                      className={
                        achievement.unlocked
                          ? "text-orange-400"
                          : "text-zinc-600"
                      }
                    >
                      {achievement.icon}
                    </div>
                    <p className="text-xs mt-2 text-zinc-400">
                      {achievement.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Sessions */}
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <h3 className="text-xl font-bold mb-6">Próximas Sesiones</h3>
              <div className="space-y-4">
                {upcomingSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-4 bg-zinc-800/50 border border-zinc-700 rounded-xl hover:border-orange-500/50 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-xl flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-orange-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{session.type}</h4>
                        <p className="text-sm text-zinc-400">
                          {session.counselor}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-orange-400">
                        {session.date}
                      </p>
                      <p className="text-xs text-zinc-500">{session.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Journal Tab */}
        {activeTab === "journal" && (
          <div className="space-y-6">
            <div className="p-8 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6">¿Cómo te sientes hoy?</h3>

              {/* Mood Selector */}
              <div className="mb-8">
                <label className="block text-sm font-semibold mb-4 text-zinc-400">
                  Estado de ánimo
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {moodOptions.map((mood) => (
                    <button
                      key={mood.value}
                      onClick={() => setCurrentMood(mood.value)}
                      className={`p-4 rounded-2xl border-2 transition-all ${
                        currentMood === mood.value
                          ? "border-orange-500 bg-orange-500/20"
                          : "border-zinc-700 hover:border-zinc-600"
                      }`}
                    >
                      <div className={`${mood.color} flex justify-center mb-2`}>
                        {mood.icon}
                      </div>
                      <p className="text-xs text-zinc-400">{mood.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Craving Level */}
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-semibold text-zinc-400">
                    Nivel de ansiedad
                  </label>
                  <span className="text-orange-400 font-bold">
                    {cravingLevel}/10
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={cravingLevel}
                  onChange={(e) => setCravingLevel(Number(e.target.value))}
                  className="w-full h-3 bg-zinc-800 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #FF8C42 0%, #FF8C42 ${
                      cravingLevel * 10
                    }%, #27272a ${cravingLevel * 10}%, #27272a 100%)`,
                  }}
                />
              </div>

              {/* Journal Entry */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-zinc-400">
                  Escribe sobre tu día
                </label>
                <textarea
                  value={journalEntry}
                  onChange={(e) => setJournalEntry(e.target.value)}
                  placeholder="Comparte tus pensamientos, logros, desafíos o cualquier cosa que quieras recordar..."
                  className="w-full h-40 p-4 bg-zinc-900/50 border border-zinc-700 rounded-2xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none resize-none"
                />
              </div>

              <button
                onClick={handleSaveJournal}
                className="w-full py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all disabled:opacity-50"
                disabled={!journalEntry.trim()}
              >
                Guardar Entrada
              </button>
            </div>

            {/* Previous Entries */}
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <h3 className="text-xl font-bold mb-6">Entradas Recientes</h3>
              <div className="space-y-4">
                {journalEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 bg-zinc-800/50 border border-zinc-700 rounded-xl hover:border-orange-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-zinc-400">
                        {entry.date}
                      </span>
                      <div className="flex items-center gap-2">
                        {entry.mood === "happy" && (
                          <Smile className="w-4 h-4 text-green-400" />
                        )}
                        {entry.mood === "neutral" && (
                          <Meh className="w-4 h-4 text-yellow-400" />
                        )}
                        {entry.mood === "sad" && (
                          <Frown className="w-4 h-4 text-red-400" />
                        )}
                        <span className="text-xs text-zinc-500">
                          Ansiedad: {entry.craving}/10
                        </span>
                      </div>
                    </div>
                    <p className="text-zinc-300 text-sm">{entry.excerpt}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Goals Tab */}
        {activeTab === "goals" && (
          <div className="space-y-6">
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Mis Objetivos</h3>
                <button
                  onClick={() => {
                    const newGoal = {
                      id: Date.now(),
                      title: "Nuevo objetivo",
                      completed: false,
                      progress: 0,
                    };
                    setGoals((prev) => [newGoal, ...prev]);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                >
                  + Nuevo Objetivo
                </button>
              </div>

              <div className="space-y-4">
                {goals.map((goal) => {
                  const total = parseGoalTotal(goal.title);
                  const pct = Math.round(
                    ((goal.progress || (goal.completed ? total : 0)) / total) *
                      100
                  );
                  return (
                    <div
                      key={goal.id}
                      className={`p-6 rounded-2xl border transition-all ${
                        goal.completed
                          ? "bg-green-500/10 border-green-500/30"
                          : "bg-zinc-800/50 border-zinc-700 hover:border-orange-500/50"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`mt-1 ${
                            goal.completed ? "text-green-400" : "text-zinc-600"
                          }`}
                        >
                          {goal.completed ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : (
                            <Circle className="w-6 h-6" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4
                            className={`font-semibold mb-2 ${
                              goal.completed ? "text-green-400" : "text-white"
                            }`}
                          >
                            {goal.title}
                          </h4>
                          {goal.completed ? (
                            <p className="text-sm text-zinc-400">
                              Completado el {goal.date}
                            </p>
                          ) : (
                            <>
                              <div className="mb-2">
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-zinc-400">
                                    Progreso
                                  </span>
                                  <span className="text-orange-400 font-semibold">
                                    {goal.progress || 0}/{total}
                                  </span>
                                </div>
                                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full transition-all duration-500"
                                    style={{ width: `${Math.min(100, pct)}%` }}
                                  />
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <button
                                  onClick={() => {
                                    setGoals((prev) =>
                                      prev.map((g) =>
                                        g.id === goal.id
                                          ? {
                                              ...g,
                                              progress: Math.min(
                                                total,
                                                (g.progress || 0) + 1
                                              ),
                                            }
                                          : g
                                      )
                                    );
                                  }}
                                  className="px-3 py-1 text-sm bg-zinc-800/60 rounded-lg hover:bg-zinc-800/80"
                                >
                                  +1
                                </button>
                                <button
                                  onClick={() => {
                                    setGoals((prev) =>
                                      prev.map((g) =>
                                        g.id === goal.id
                                          ? {
                                              ...g,
                                              completed: true,
                                              date: "Hoy",
                                            }
                                          : g
                                      )
                                    );
                                  }}
                                  className="px-3 py-1 text-sm bg-green-600/20 rounded-lg hover:bg-green-600/30"
                                >
                                  Marcar completado
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Resources Tab */}
        {activeTab === "resources" && (
          <div className="space-y-6">
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Recursos de Apoyo</h3>
                <div className="flex items-center gap-2">
                  <input
                    value={filterResources}
                    onChange={(e) => setFilterResources(e.target.value)}
                    placeholder="Buscar recursos o categoría..."
                    className="px-3 py-2 bg-zinc-800/50 border border-zinc-700 rounded-xl text-sm placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {filteredResources.map((resource) => (
                  <div
                    key={resource.id}
                    onClick={() => handleResourceOpen(resource)}
                    className="group p-6 bg-zinc-800/50 border border-zinc-700 rounded-2xl hover:border-orange-500/50 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-xl flex items-center justify-center">
                        {resource.type === "video" && (
                          <Video className="w-6 h-6 text-orange-400" />
                        )}
                        {resource.type === "audio" && (
                          <Music className="w-6 h-6 text-orange-400" />
                        )}
                        {resource.type === "article" && (
                          <FileText className="w-6 h-6 text-orange-400" />
                        )}
                        {resource.type === "exercise" && (
                          <Target className="w-6 h-6 text-orange-400" />
                        )}
                      </div>
                      <span className="text-xs px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                        {resource.category}
                      </span>
                    </div>
                    <h4 className="font-semibold mb-1">{resource.title}</h4>
                    <p className="text-sm text-zinc-400 mb-3">
                      {resource.duration}
                    </p>
                    <div className="flex items-center justify-between text-sm text-zinc-500">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{resource.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                        <button className="flex items-center gap-2 px-3 py-1 bg-zinc-900/40 rounded-lg text-xs">
                          <PlayIconFallback />
                          Reproducir
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredResources.length === 0 && (
                  <div className="p-6 bg-zinc-800/30 border border-zinc-700 rounded-2xl text-zinc-400">
                    No se encontraron recursos para tu búsqueda.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Community Tab */}
        {activeTab === "community" && (
          <div className="space-y-6">
            <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Comunidad de Apoyo</h3>
                <div className="flex items-center gap-2">
                  <input
                    value={searchCommunity}
                    onChange={(e) => setSearchCommunity(e.target.value)}
                    placeholder="Buscar mensajes o usuarios..."
                    className="px-3 py-2 bg-zinc-800/50 border border-zinc-700 rounded-xl text-sm placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mb-4">
                <textarea
                  value={communityPost}
                  onChange={(e) => setCommunityPost(e.target.value)}
                  placeholder="Comparte algo con la comunidad..."
                  className="w-full p-4 bg-zinc-900/50 border border-zinc-700 rounded-2xl text-white placeholder-zinc-500 focus:outline-none resize-none"
                />
                <div className="flex items-center justify-between mt-3">
                  <div className="text-sm text-zinc-500">
                    Sé amable y respeta las reglas del grupo.
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCommunityPost("")}
                      className="px-3 py-2 text-sm bg-zinc-800/40 rounded-xl"
                    >
                      Limpiar
                    </button>
                    <button
                      onClick={handlePostCommunity}
                      disabled={!communityPost.trim()}
                      className="px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                    >
                      Publicar
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {filteredCommunity.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-4 bg-zinc-800/50 border border-zinc-700 rounded-xl flex items-start justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-zinc-800/70 flex items-center justify-center text-zinc-300">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="font-semibold">{msg.user}</h4>
                          <span className="text-xs text-zinc-500">
                            {msg.time}
                          </span>
                        </div>
                        <p className="text-zinc-300 mt-2">{msg.message}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => toggleLike(msg.id)}
                        className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm ${
                          msg.liked
                            ? "bg-red-600/20 text-red-300"
                            : "bg-zinc-800/30 text-zinc-300"
                        }`}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{msg.likes}</span>
                      </button>

                      <button className="px-2 py-1 text-xs bg-zinc-800/30 rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {filteredCommunity.length === 0 && (
                  <div className="p-4 bg-zinc-800/30 border border-zinc-700 rounded-xl text-zinc-400">
                    No hay mensajes que coincidan con tu búsqueda.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Small inline helper component to represent a play icon (lucide didn't include a direct Play import above).
 * You can replace with a real icon import if desired.
 */
function PlayIconFallback() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className="opacity-90"
    >
      <path d="M5 3v18l15-9L5 3z" fill="currentColor" />
    </svg>
  );
}
