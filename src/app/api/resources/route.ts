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
        const category = searchParams.get('category')
        const type = searchParams.get('type')

        let where: any = { isPublic: true }
        if (category) where.category = category
        if (type) where.type = type

        const resources = await prisma.resource.findMany({
            where,
            orderBy: { createdAt: 'desc' }
        })

        return NextResponse.json({ resources })
    } catch (error) {
        console.error('Error fetching resources:', error)
        return NextResponse.json({ error: 'Error al obtener recursos' }, { status: 500 })
    }
}
