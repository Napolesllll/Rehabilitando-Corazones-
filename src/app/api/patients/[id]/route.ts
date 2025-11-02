import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const patient = await prisma.patient.findUnique({
            where: { id: params.id },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        avatar: true
                    }
                },
                sessions: {
                    orderBy: { scheduledAt: 'desc' },
                    take: 10
                },
                progress: {
                    orderBy: { date: 'desc' },
                    take: 30
                },
                goals: {
                    orderBy: { createdAt: 'desc' }
                },
                achievements: {
                    orderBy: { unlockedAt: 'desc' }
                }
            }
        })

        if (!patient) {
            return NextResponse.json({ error: 'Paciente no encontrado' }, { status: 404 })
        }

        return NextResponse.json({ patient })
    } catch (error) {
        console.error('Error fetching patient:', error)
        return NextResponse.json({ error: 'Error al obtener paciente' }, { status: 500 })
    }
}

export async function PATCH(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getServerSession(authOptions)

        if (
            !session ||
            !session.user ||
            (session.user.role !== 'ADMIN' && session.user.role !== 'COUNSELOR')
        ) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const data = await req.json()

        const patient = await prisma.patient.update({
            where: { id: params.id },
            data: {
                ...data,
                updatedAt: new Date()
            }
        })

        return NextResponse.json({ patient })
    } catch (error) {
        console.error('Error updating patient:', error)
        return NextResponse.json({ error: 'Error al actualizar paciente' }, { status: 500 })
    }
}