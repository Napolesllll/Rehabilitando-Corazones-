"use client";
import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  Shield,
  AlertTriangle,
  Heart,
  X,
  Check,
  Clock,
  User,
  MapPin,
  FileText,
  Send,
} from "lucide-react";

export default function EmergencySystem() {
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [emergencyType, setEmergencyType] = useState("");
  const [urgencyLevel, setUrgencyLevel] = useState(5);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emergencyTypes = [
    {
      id: "craving",
      label: "Ansiedad Severa",
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "bg-yellow-500",
    },
    {
      id: "panic",
      label: "Ataque de Pánico",
      icon: <Heart className="w-5 h-5" />,
      color: "bg-orange-500",
    },
    {
      id: "suicidal",
      label: "Pensamientos Suicidas",
      icon: <Shield className="w-5 h-5" />,
      color: "bg-red-600",
    },
    {
      id: "relapse",
      label: "Riesgo de Recaída",
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "bg-amber-500",
    },
    {
      id: "violence",
      label: "Violencia/Agresión",
      icon: <Shield className="w-5 h-5" />,
      color: "bg-red-700",
    },
    {
      id: "other",
      label: "Otra Emergencia",
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "bg-zinc-600",
    },
  ];

  const quickContacts = [
    {
      id: 1,
      name: "Línea de Crisis 24/7",
      phone: "300-XXX-XXXX",
      available: true,
      avgResponseTime: "2 min",
      icon: <Phone className="w-5 h-5" />,
    },
    {
      id: 2,
      name: "WhatsApp de Emergencia",
      phone: "573001234567",
      available: true,
      avgResponseTime: "5 min",
      icon: <MessageCircle className="w-5 h-5" />,
    },
    {
      id: 3,
      name: "Consejero de Guardia",
      phone: "300-YYY-YYYY",
      available: true,
      avgResponseTime: "10 min",
      icon: <User className="w-5 h-5" />,
    },
  ];

  const copingStrategies = [
    {
      id: 1,
      title: "Respiración 4-7-8",
      duration: "2 min",
      description: "Inhala 4 seg, sostén 7 seg, exhala 8 seg",
      category: "Respiración",
    },
    {
      id: 2,
      title: "Técnica de Grounding",
      duration: "5 min",
      description: "5 cosas que ves, 4 que tocas, 3 que oyes...",
      category: "Mindfulness",
    },
    {
      id: 3,
      title: "Llamar a un Compañero",
      duration: "10 min",
      description: "Contacta con alguien de tu red de apoyo",
      category: "Apoyo",
    },
    {
      id: 4,
      title: "Lectura de Afirmaciones",
      duration: "3 min",
      description: "Lee tus afirmaciones positivas guardadas",
      category: "Mental",
    },
  ];

  const handleSubmitEmergency = () => {
    // Aquí iría la lógica para enviar la emergencia
    console.log({
      type: emergencyType,
      urgency: urgencyLevel,
      description,
      location,
    });
    setSubmitted(true);

    // Simular respuesta después de 2 segundos
    setTimeout(() => {
      setShowEmergencyModal(false);
      setSubmitted(false);
      setEmergencyType("");
      setDescription("");
      setLocation("");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full mb-6 animate-pulse">
            <Shield className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Centro de Crisis y Apoyo
            </span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Estamos aquí para ti 24/7. No estás solo en este momento difícil.
          </p>
        </div>

        {/* Emergency Button */}
        <div className="mb-12 flex justify-center">
          <button
            onClick={() => setShowEmergencyModal(true)}
            className="group relative px-12 py-8 bg-gradient-to-r from-red-600 to-red-500 rounded-3xl font-bold text-2xl hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 hover:scale-105 animate-pulse"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative flex items-center gap-4">
              <Phone className="w-8 h-8" />
              <span>¡NECESITO AYUDA AHORA!</span>
            </div>
          </button>
        </div>

        {/* Quick Contacts */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Phone className="w-6 h-6 text-orange-400" />
            Contactos de Emergencia
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickContacts.map((contact) => (
              <div
                key={contact.id}
                className="group p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl hover:border-orange-500/50 transition-all hover:scale-105 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl flex items-center justify-center text-orange-400">
                    {contact.icon}
                  </div>
                  {contact.available && (
                    <span className="flex items-center gap-1 text-xs text-green-400">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      Disponible
                    </span>
                  )}
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-orange-400 transition-colors">
                  {contact.name}
                </h3>
                <p className="text-2xl font-bold text-orange-400 mb-2">
                  {contact.phone}
                </p>
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <Clock className="w-4 h-4" />
                  Respuesta promedio: {contact.avgResponseTime}
                </div>
                <button className="mt-4 w-full py-2 bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/30 rounded-xl transition-all">
                  Llamar Ahora
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Coping Strategies */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Heart className="w-6 h-6 text-orange-400" />
            Estrategias de Afrontamiento
          </h2>
          <p className="text-zinc-400 mb-6">
            Mientras esperas ayuda, estas técnicas pueden ayudarte a sentirte
            más tranquilo
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {copingStrategies.map((strategy) => (
              <div
                key={strategy.id}
                className="p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl hover:border-orange-500/50 transition-all cursor-pointer group"
              >
                <div className="text-xs px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full inline-block mb-3">
                  {strategy.category}
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-orange-400 transition-colors">
                  {strategy.title}
                </h3>
                <p className="text-sm text-zinc-400 mb-3">
                  {strategy.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Clock className="w-3 h-3" />
                  {strategy.duration}
                </div>
                <button className="mt-4 w-full py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl text-sm font-semibold hover:shadow-lg transition-all">
                  Comenzar
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Plan */}
        <div className="p-8 bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-3xl">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-orange-400" />
            Tu Plan de Seguridad Personal
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Señales de Advertencia:</h3>
              <ul className="space-y-2 text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Aumento de pensamientos negativos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Aislamiento social</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Cambios en el sueño o apetito</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Acciones Inmediatas:</h3>
              <ul className="space-y-2 text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Llamar a línea de crisis</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Contactar a mi red de apoyo</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Usar técnicas de afrontamiento</span>
                </li>
              </ul>
            </div>
          </div>
          <button className="mt-6 px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-xl font-semibold transition-all">
            Editar Mi Plan de Seguridad
          </button>
        </div>

        {/* Emergency Modal */}
        {showEmergencyModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <div className="bg-zinc-900 border border-orange-500/30 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {!submitted ? (
                <>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Shield className="w-6 h-6 text-red-400" />
                        Reportar Emergencia
                      </h2>
                      <button
                        onClick={() => setShowEmergencyModal(false)}
                        className="p-2 hover:bg-zinc-800 rounded-xl transition-colors"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Emergency Type Selection */}
                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-3 text-zinc-400">
                        Tipo de Emergencia
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {emergencyTypes.map((type) => (
                          <button
                            key={type.id}
                            onClick={() => setEmergencyType(type.id)}
                            className={`p-4 rounded-xl border-2 transition-all ${
                              emergencyType === type.id
                                ? `border-orange-500 ${type.color} bg-opacity-20`
                                : "border-zinc-700 hover:border-zinc-600"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`${type.color} p-2 rounded-lg text-white`}
                              >
                                {type.icon}
                              </div>
                              <span className="text-sm font-semibold">
                                {type.label}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Urgency Level */}
                    <div className="mb-6">
                      <div className="flex justify-between mb-2">
                        <label className="block text-sm font-semibold text-zinc-400">
                          Nivel de Urgencia
                        </label>
                        <span className="text-orange-400 font-bold">
                          {urgencyLevel}/10
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={urgencyLevel}
                        onChange={(e) =>
                          setUrgencyLevel(Number(e.target.value))
                        }
                        className="w-full h-3 bg-zinc-800 rounded-full appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #ef4444 0%, #f59e0b ${
                            urgencyLevel * 10
                          }%, #27272a ${urgencyLevel * 10}%, #27272a 100%)`,
                        }}
                      />
                      <div className="flex justify-between text-xs text-zinc-500 mt-1">
                        <span>Leve</span>
                        <span>Crítico</span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-3 text-zinc-400">
                        Describe tu situación
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Cuéntanos qué está pasando..."
                        className="w-full h-32 p-4 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none resize-none"
                      />
                    </div>

                    {/* Location */}
                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-3 text-zinc-400">
                        ¿Dónde estás? (opcional)
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="Tu ubicación actual"
                          className="w-full pl-10 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <button
                        onClick={handleSubmitEmergency}
                        disabled={!emergencyType}
                        className="flex-1 py-4 bg-gradient-to-r from-red-600 to-orange-500 rounded-xl font-bold hover:shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <Send className="w-5 h-5" />
                        Enviar Alerta de Emergencia
                      </button>
                      <button
                        onClick={() => setShowEmergencyModal(false)}
                        className="px-6 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-semibold transition-all"
                      >
                        Cancelar
                      </button>
                    </div>

                    <p className="text-xs text-zinc-500 mt-4 text-center">
                      Tu reporte es confidencial y será atendido de inmediato
                    </p>
                  </div>
                </>
              ) : (
                <div className="p-12 text-center">
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold mb-4">¡Alerta Enviada!</h2>
                  <p className="text-zinc-400 mb-2">
                    Un consejero de crisis te contactará en los próximos
                    minutos.
                  </p>
                  <p className="text-sm text-zinc-500">
                    Mantén tu teléfono cerca. No estás solo.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
