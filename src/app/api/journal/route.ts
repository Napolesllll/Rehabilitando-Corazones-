import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { encrypt } from '@/lib/encryption'

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const entries = await prisma.journalEntry.findMany({
            where: { userId: session.user.id },
            orderBy: { createdAt: 'desc' },
            take: 30
        })

        return NextResponse.json({ entries })
    } catch (error) {
        console.error('Error fetching journal entries:', error)
        return NextResponse.json({ error: 'Error al obtener entradas' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const data = await req.json()
        const { content, mood, cravingLevel, tags } = data

        const encryptedContent = encrypt(content)

        const entry = await prisma.journalEntry.create({
            data: {
                userId: session.user.id,
                content: encryptedContent,
                mood,
                cravingLevel,
                tags: tags || []
            }
        })

        return NextResponse.json({ entry }, { status: 201 })
    } catch (error) {
        console.error('Error creating journal entry:', error)
        return NextResponse.json({ error: 'Error al crear entrada' }, { status: 500 })
    }
}