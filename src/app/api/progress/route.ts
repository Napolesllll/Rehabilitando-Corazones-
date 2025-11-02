import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { calculateSobrietyDays } from '@/lib/utils'

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const data = await req.json()
        const { patientId, mood, cravingLevel, anxietyLevel, notes } = data

        const patient = await prisma.patient.findUnique({
            where: { id: patientId }
        })

        if (!patient) {
            return NextResponse.json({ error: 'Paciente no encontrado' }, { status: 404 })
        }

        const sobrietyDays = calculateSobrietyDays(patient.sobrietyDate)

        const progress = await prisma.progress.create({
            data: {
                patientId,
                sobrietyDays,
                mood,
                cravingLevel,
                anxietyLevel,
                notes
            }
        })

        return NextResponse.json({ progress }, { status: 201 })
    } catch (error) {
        console.error('Error creating progress:', error)
        return NextResponse.json({ error: 'Error al registrar progreso' }, { status: 500 })
    }
}