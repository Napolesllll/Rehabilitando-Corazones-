// src/app/auth/page.tsx
"use client";
import React, { useState } from "react";
import {
  Heart,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AuthSystem() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es requerida";
    } else if (formData.password.length < 6) {
      newErrors.password = "Mínimo 6 caracteres";
    }

    if (!isLogin) {
      if (!formData.name) {
        newErrors.name = "El nombre es requerido";
      }
      if (!formData.phone) {
        newErrors.phone = "El teléfono es requerido";
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Confirma tu contraseña";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Las contraseñas no coinciden";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      if (isLogin) {
        // LOGIN con NextAuth
        const result = await signIn("credentials", {
          email: formData.email,
          password: formData.password,
          redirect: false,
        });

        if (result?.error) {
          setErrors({ email: result.error });
          setIsLoading(false);
          return;
        }

        // Obtener la sesión para saber el rol
        const response = await fetch("/api/auth/session");
        const session = await response.json();

        // Redirigir según el rol
        if (session?.user?.role === "ADMIN") {
          router.push("/admin");
        } else if (session?.user?.role === "COUNSELOR") {
          router.push("/consejero");
        } else if (session?.user?.role === "PATIENT") {
          router.push("/paciente");
        } else {
          router.push("/");
        }
      } else {
        // REGISTRO - Crear nuevo usuario
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
            name: formData.name,
            phone: formData.phone,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setErrors({ email: data.error || "Error al registrar" });
          setIsLoading(false);
          return;
        }

        // Auto-login después del registro
        await signIn("credentials", {
          email: formData.email,
          password: formData.password,
          redirect: false,
        });

        router.push("/paciente");
      }
    } catch (error: any) {
      console.error("Error:", error);
      setErrors({ email: "Error de conexión" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async (email: string) => {
    setFormData({ ...formData, email, password: "demo123" });
    setIsLogin(true);
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password: "demo123",
        redirect: false,
      });

      if (result?.error) {
        setErrors({ email: result.error });
        setIsLoading(false);
        return;
      }

      // Obtener sesión y redirigir
      const response = await fetch("/api/auth/session");
      const session = await response.json();

      if (session?.user?.role === "ADMIN") {
        router.push("/admin");
      } else if (session?.user?.role === "COUNSELOR") {
        router.push("/consejero");
      } else if (session?.user?.role === "PATIENT") {
        router.push("/paciente");
      }
    } catch (error) {
      setErrors({ email: "Error al iniciar sesión" });
    } finally {
      setIsLoading(false);
    }
  };

  const quickLoginButtons = [
    {
      role: "Paciente",
      email: "paciente@ejemplo.com",
      color: "from-blue-500 to-cyan-500",
    },
    {
      role: "Consejero",
      email: "consejero@rehabilitandocorazones.org",
      color: "from-green-500 to-emerald-500",
    },
    {
      role: "Admin",
      email: "admin@rehabilitandocorazones.org",
      color: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:block">
          <div className="flex items-center gap-4 mb-8">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-600 flex items-center justify-center animate-pulse">
                <Heart className="w-10 h-10 text-red-600 fill-red-600" />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 blur-2xl opacity-50"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Rehabilitando Corazones
              </h1>
              <p className="text-zinc-400">Transformando vidas con amor</p>
            </div>
          </div>

          <h2 className="text-4xl font-bold mb-6 leading-tight">
            Tu camino hacia la{" "}
            <span className="text-orange-400">recuperación</span> comienza aquí
          </h2>

          <p className="text-zinc-400 text-lg mb-8">
            Un espacio seguro y confidencial donde encontrarás el apoyo que
            necesitas para tu proceso de sanación.
          </p>

          <div className="space-y-4">
            {[
              {
                icon: <Shield className="w-5 h-5" />,
                text: "Confidencialidad garantizada",
              },
              {
                icon: <Heart className="w-5 h-5" />,
                text: "Apoyo profesional 24/7",
              },
              {
                icon: <CheckCircle className="w-5 h-5" />,
                text: "Programa personalizado",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-zinc-300">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400">
                  {item.icon}
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-8 shadow-2xl">
            <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center">
                <Heart className="w-6 h-6 text-red-600 fill-red-600" />
              </div>
              <span className="text-xl font-bold">Rehabilitando Corazones</span>
            </div>

            <div className="flex gap-2 p-2 bg-zinc-800/50 rounded-2xl mb-8">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  isLogin
                    ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  !isLogin
                    ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Registrarse
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold mb-2 text-zinc-400">
                    Nombre Completo
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Tu nombre completo"
                      className={`w-full pl-12 pr-4 py-3 bg-zinc-800 border ${
                        errors.name ? "border-red-500" : "border-zinc-700"
                      } rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none transition-colors`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-2 text-zinc-400">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className={`w-full pl-12 pr-4 py-3 bg-zinc-800 border ${
                      errors.email ? "border-red-500" : "border-zinc-700"
                    } rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none transition-colors`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.email}
                  </p>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold mb-2 text-zinc-400">
                    Teléfono
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="300-123-4567"
                      className={`w-full pl-12 pr-4 py-3 bg-zinc-800 border ${
                        errors.phone ? "border-red-500" : "border-zinc-700"
                      } rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none transition-colors`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-2 text-zinc-400">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`w-full pl-12 pr-12 py-3 bg-zinc-800 border ${
                      errors.password ? "border-red-500" : "border-zinc-700"
                    } rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none transition-colors`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-400"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.password}
                  </p>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold mb-2 text-zinc-400">
                    Confirmar Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className={`w-full pl-12 pr-4 py-3 bg-zinc-800 border ${
                        errors.confirmPassword
                          ? "border-red-500"
                          : "border-zinc-700"
                      } rounded-xl text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none transition-colors`}
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              {isLogin && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Procesando...
                  </>
                ) : (
                  <>
                    {isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-zinc-700"></div>
              <span className="text-sm text-zinc-500">o prueba con</span>
              <div className="flex-1 h-px bg-zinc-700"></div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-zinc-500 text-center mb-3">
                Acceso rápido (Demo):
              </p>
              {quickLoginButtons.map((btn, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickLogin(btn.email)}
                  disabled={isLoading}
                  className={`w-full py-2 bg-gradient-to-r ${btn.color} bg-opacity-20 border border-opacity-30 rounded-xl text-sm font-semibold hover:bg-opacity-30 transition-all flex items-center justify-between px-4 disabled:opacity-50`}
                >
                  <span>{btn.role}</span>
                  <span className="text-xs text-zinc-400">{btn.email}</span>
                </button>
              ))}
            </div>

            <p className="mt-6 text-xs text-center text-zinc-500">
              {isLogin ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-orange-400 hover:text-orange-300 font-semibold"
              >
                {isLogin ? "Regístrate aquí" : "Inicia sesión"}
              </button>
            </p>

            {!isLogin && (
              <p className="mt-4 text-xs text-center text-zinc-500">
                Al registrarte, aceptas nuestros términos de servicio y política
                de privacidad. Toda tu información es{" "}
                <span className="text-orange-400 font-semibold">
                  100% confidencial
                </span>
                .
              </p>
            )}
          </div>

          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-center">
            <p className="text-sm text-zinc-300 mb-2">
              ¿Necesitas ayuda inmediata?
            </p>
            <a
              href="tel:3001234567"
              className="text-red-400 font-bold hover:text-red-300 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Línea de Crisis: 300-XXX-XXXX
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
