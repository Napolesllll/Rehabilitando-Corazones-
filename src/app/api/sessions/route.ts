import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const { searchParams } = new URL(req.url)
        const patientId = searchParams.get('patientId')
        const status = searchParams.get('status')
        const today = searchParams.get('today') === 'true'

        let where: any = {}

        if (patientId) where.patientId = patientId
        if (status) where.status = status
        if (today) {
            const start = new Date()
            start.setHours(0, 0, 0, 0)
            const end = new Date()
            end.setHours(23, 59, 59, 999)
            where.scheduledAt = { gte: start, lte: end }
        }

        const sessions = await prisma.session.findMany({
            where,
            include: {
                patient: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                },
                counselor: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                }
            },
            orderBy: { scheduledAt: 'desc' }
        })

        return NextResponse.json({ sessions })
    } catch (error) {
        console.error('Error fetching sessions:', error)
        return NextResponse.json({ error: 'Error al obtener sesiones' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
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
        const { patientId, type, scheduledAt, duration, counselorId } = data

        const newSession = await prisma.session.create({
            data: {
                patientId,
                userId: session.user.id,
                counselorId: counselorId || null,
                type,
                scheduledAt: new Date(scheduledAt),
                duration,
                status: 'SCHEDULED'
            }
        })

        return NextResponse.json({ session: newSession }, { status: 201 })
    } catch (error) {
        console.error('Error creating session:', error)
        return NextResponse.json({ error: 'Error al crear sesión' }, { status: 500 })
    }
}