import { User, Patient, Session, Role } from '@prisma/client'

export type SafeUser = Omit<User, 'password' | 'emailVerified'> & {
    emailVerified: string | null
}

export type PatientWithUser = Patient & {
    user: SafeUser
}

export type SessionWithRelations = Session & {
    patient: PatientWithUser
    counselor?: {
        id: string
        user: SafeUser
    }
}

export interface DashboardStats {
    totalPatients: number
    activePatients: number
    todaySessions: number
    successRate: number
    emergencyCalls: number
}

export interface PatientProgress {
    date: string
    mood: number
    cravingLevel: number
}

export interface ChartData {
    name: string
    value: number
    [key: string]: any
}