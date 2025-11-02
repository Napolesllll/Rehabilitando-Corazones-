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

        const posts = await prisma.communityPost.findMany({
            where: { isApproved: true },
            include: {
                user: {
                    select: {
                        name: true,
                        avatar: true
                    }
                },
                likes: true
            },
            orderBy: { createdAt: 'desc' },
            take: 50
        })

        return NextResponse.json({ posts })
    } catch (error) {
        console.error('Error fetching community posts:', error)
        return NextResponse.json({ error: 'Error al obtener publicaciones' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const data = await req.json()
        const { content, category, isAnonymous } = data

        const post = await prisma.communityPost.create({
            data: {
                userId: session.user.id,
                content,
                category: category || 'SUPPORT',
                isAnonymous: isAnonymous || false,
                isApproved: false // Requiere moderación
            }
        })

        return NextResponse.json({ post }, { status: 201 })
    } catch (error) {
        console.error('Error creating post:', error)
        return NextResponse.json({ error: 'Error al crear publicación' }, { status: 500 })
    }
}
