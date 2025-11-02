"use client";
import React, { useState, useEffect } from "react";

import {
  Heart,
  Users,
  Calendar,
  Shield,
  Phone,
  ChevronRight,
  Sparkles,
  Target,
  BookOpen,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Terapia Grupal",
      description:
        "Sesiones grupales donde compartimos experiencias y nos apoyamos mutuamente en el camino a la recuperación.",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Apoyo Individual",
      description:
        "Atención personalizada con profesionales especializados en adicciones y salud mental.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Plan Personalizado",
      description:
        "Diseñamos un programa único adaptado a tus necesidades y metas específicas.",
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Recursos Educativos",
      description:
        "Acceso a material educativo, talleres y herramientas para tu proceso de sanación.",
    },
  ];

  const stats = [
    { value: "500+", label: "Vidas Transformadas" },
    { value: "95%", label: "Tasa de Éxito" },
    { value: "15+", label: "Años de Experiencia" },
    { value: "24/7", label: "Apoyo Disponible" },
  ];

  const testimonials = [
    {
      text: "Llegué sin esperanza y encontré una familia que me ayudó a recuperar mi vida. Hoy llevo 2 años sobrio.",
      author: "Anónimo",
      role: "Paciente Graduado",
    },
    {
      text: "El apoyo emocional que recibí fue fundamental. Aprendí a amar mi vida nuevamente.",
      author: "Anónimo",
      role: "En Recuperación",
    },
    {
      text: "No solo salvaron mi vida, me enseñaron a vivirla. Eternamente agradecido.",
      author: "Anónimo",
      role: "Paciente Graduado",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-600 flex items-center justify-center animate-pulse">
                  <Heart className="w-7 h-7 text-red-600 fill-red-600" />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 blur-lg opacity-50"></div>
              </div>
              <div>
                <h1 className="font-bold text-xl bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  Rehabilitando Corazones
                </h1>
                <p className="text-xs text-zinc-400">Transformando vidas</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a
                href="#servicios"
                className="text-zinc-300 hover:text-orange-400 transition-colors"
              >
                Servicios
              </a>
              <a
                href="#nosotros"
                className="text-zinc-300 hover:text-orange-400 transition-colors"
              >
                Nosotros
              </a>
              <a
                href="#testimonios"
                className="text-zinc-300 hover:text-orange-400 transition-colors"
              >
                Testimonios
              </a>
              <a
                href="#contacto"
                className="text-zinc-300 hover:text-orange-400 transition-colors"
              >
                Contacto
              </a>
              <Link href="/crisis">
                <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105">
                  Buscar Ayuda
                </button>
              </Link>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 animate-in fade-in slide-in-from-top">
              <a
                href="#servicios"
                className="block text-zinc-300 hover:text-orange-400"
              >
                Servicios
              </a>
              <a
                href="#nosotros"
                className="block text-zinc-300 hover:text-orange-400"
              >
                Nosotros
              </a>
              <a
                href="#testimonios"
                className="block text-zinc-300 hover:text-orange-400"
              >
                Testimonios
              </a>
              <a
                href="#contacto"
                className="block text-zinc-300 hover:text-orange-400"
              >
                Contacto
              </a>
              <Link href="/crisis">
                <button className="w-full px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-semibold">
                  Buscar Ayuda
                </button>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          ></div>
          <div
            className="absolute bottom-1/4 -right-20 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl"
            style={{ transform: `translateY(${-scrollY * 0.2}px)` }}
          ></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,140,66,0.1),transparent_50%)]"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-flex mt-5 items-center gap-2 px-4 py-2 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/30 rounded-full mb-8 animate-in fade-in slide-in-from-bottom duration-500">
            <Sparkles className="w-4 h-4 text-yellow-400" />

            <span className="text-sm text-zinc-300">
              Tu sanación comienza aquí
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom duration-700">
            <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Rehabilitando
            </span>
            <br />
            <span className="text-white">Corazones</span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000">
            Trabajamos con amor y profesionalismo en la recuperación de personas
            con adicciones y enfermedades emocionales
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
            <Link href="/auth">
              <button className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2">
                Comienza tu Recuperación
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <button className="px-8 py-4 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/30 rounded-full font-semibold text-lg hover:bg-zinc-900 transition-all duration-300 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Línea de Crisis 24/7
            </button>
          </div>

          {/* Floating Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="group p-6 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/20"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-zinc-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-orange-500/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-orange-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Nuestros Servicios
              </span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Programas integrales diseñados para apoyarte en cada paso de tu
              recuperación
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group p-8 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-3xl hover:border-orange-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 cursor-pointer"
                style={{
                  animationDelay: `${idx * 100}ms`,
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-orange-400 group-hover:text-yellow-400 transition-colors">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-orange-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-32 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Historias de Esperanza
              </span>
            </h2>
            <p className="text-xl text-zinc-400">
              Testimonios reales de personas que transformaron sus vidas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 bg-zinc-900/50 backdrop-blur-sm border border-orange-500/20 rounded-3xl hover:border-orange-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="text-5xl text-orange-400/30 mb-4">"</div>
                <p className="text-zinc-300 mb-6 italic leading-relaxed">
                  {testimonial.text}
                </p>
                <div className="pt-4 border-t border-orange-500/20">
                  <p className="font-semibold text-white">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative p-12 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 backdrop-blur-sm border border-orange-500/30 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,140,66,0.2),transparent_70%)]"></div>

            <div className="relative z-10">
              <Shield className="w-16 h-16 mx-auto mb-6 text-orange-400" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  El Primer Paso es el Más Importante
                </span>
              </h2>
              <p className="text-xl text-zinc-300 mb-8 max-w-2xl mx-auto">
                No estás solo en este camino. Nuestro equipo está listo para
                acompañarte hacia una vida plena y saludable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105">
                  Solicitar Información
                </button>
                <button className="px-8 py-4 bg-zinc-900 border border-orange-500/30 rounded-full font-semibold text-lg hover:bg-zinc-800 transition-all duration-300">
                  Hablar con un Consejero
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-500/20 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-red-600 fill-red-600" />
                </div>
                <span className="font-bold text-lg">
                  Rehabilitando Corazones
                </span>
              </div>
              <p className="text-zinc-400 text-sm">
                Transformando vidas desde 2009
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-orange-400">Servicios</h4>
              <ul className="space-y-2 text-zinc-400 text-sm">
                <li>Terapia Individual</li>
                <li>Terapia Grupal</li>
                <li>Apoyo Familiar</li>
                <li>Talleres</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-orange-400">Recursos</h4>
              <ul className="space-y-2 text-zinc-400 text-sm">
                <li>Blog</li>
                <li>Artículos</li>
                <li>Videos</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-orange-400">Contacto</h4>
              <ul className="space-y-2 text-zinc-400 text-sm">
                <li>📞 Línea 24/7: 300-XXX-XXXX</li>
                <li>📧 info@rehabilitandocorazones.org</li>
                <li>📍 Medellín, Colombia</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-orange-500/20 text-center text-zinc-500 text-sm">
            <p>
              © 2025 Rehabilitando Corazones. Todos los derechos reservados.
            </p>
            <p className="mt-2">
              Confidencialidad garantizada • Apoyo profesional • Amor
              incondicional
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
