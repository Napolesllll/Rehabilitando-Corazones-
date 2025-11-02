import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const data = await req.json()
        const { reason, urgencyLevel, description, location } = data

        const emergencyCall = await prisma.emergencyCall.create({
            data: {
                userId: session.user.id,
                reason,
                urgencyLevel,
                description,
                location
            }
        })

        // Aquí puedes agregar notificaciones, emails, SMS, etc.
        // await sendEmergencyNotification(emergencyCall)

        return NextResponse.json({ emergencyCall }, { status: 201 })
    } catch (error) {
        console.error('Error creating emergency call:', error)
        return NextResponse.json({ error: 'Error al registrar emergencia' }, { status: 500 })
    }
}

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session || session.user.role !== 'ADMIN') {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const emergencyCalls = await prisma.emergencyCall.findMany({
            where: { resolved: false },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        phone: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return NextResponse.json({ emergencyCalls })
    } catch (error) {
        console.error('Error fetching emergency calls:', error)
        return NextResponse.json({ error: 'Error al obtener emergencias' }, { status: 500 })
    }
}