import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session || session.user.role !== 'ADMIN') {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const tomorrow = new Date(today)
        tomorrow.setDate(tomorrow.getDate() + 1)

        const [
            totalPatients,
            activePatients,
            todaySessions,
            pendingEmergencies
        ] = await Promise.all([
            prisma.patient.count(),
            prisma.patient.count({ where: { programStatus: 'ACTIVE' } }),
            prisma.session.count({
                where: {
                    scheduledAt: {
                        gte: today,
                        lt: tomorrow
                    }
                }
            }),
            prisma.emergencyCall.count({ where: { resolved: false } })
        ])

        const stats = {
            totalPatients,
            activePatients,
            todaySessions,
            emergencyCalls: pendingEmergencies,
            successRate: 94 // Esto se puede calcular basado en datos reales
        }

        return NextResponse.json({ stats })
    } catch (error) {
        console.error('Error fetching stats:', error)
        return NextResponse.json({ error: 'Error al obtener estadísticas' }, { status: 500 })
    }
}