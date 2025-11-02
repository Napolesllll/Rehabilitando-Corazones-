
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
    locale: es
  })
}

export function calculateSobrietyDays(sobrietyDate: Date | null): number {
  if (!sobrietyDate) return 0
  const today = new Date()
  const diff = today.getTime() - new Date(sobrietyDate).getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export function getMoodEmoji(mood: number): string {
  if (mood >= 8) return '😊'
  if (mood >= 6) return '🙂'
  if (mood >= 4) return '😐'
  if (mood >= 2) return '😔'
  return '😢'
}

export function getCravingLevel(level: number): string {
  if (level >= 8) return 'Muy Alto'
  if (level >= 6) return 'Alto'
  if (level >= 4) return 'Moderado'
  if (level >= 2) return 'Bajo'
  return 'Muy Bajo'
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`
  }
  return phone
}

export function generatePatientCode(): string {
  const timestamp = Date.now().toString(36)
  const randomStr = Math.random().toString(36).substring(2, 7)
  return `P-${timestamp}-${randomStr}`.toUpperCase()
}
