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

        if (!patientId) {
            return NextResponse.json({ error: 'patientId requerido' }, { status: 400 })
        }

        const goals = await prisma.goal.findMany({
            where: { patientId },
            orderBy: { createdAt: 'desc' }
        })

        return NextResponse.json({ goals })
    } catch (error) {
        console.error('Error fetching goals:', error)
        return NextResponse.json({ error: 'Error al obtener objetivos' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const data = await req.json()
        const { patientId, title, description, category, targetDate } = data

        const goal = await prisma.goal.create({
            data: {
                patientId,
                title,
                description,
                category,
                targetDate: targetDate ? new Date(targetDate) : null
            }
        })

        return NextResponse.json({ goal }, { status: 201 })
    } catch (error) {
        console.error('Error creating goal:', error)
        return NextResponse.json({ error: 'Error al crear objetivo' }, { status: 500 })
    }
}
