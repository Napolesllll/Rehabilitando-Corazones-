import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session || (session.user?.role !== 'ADMIN' && session.user?.role !== 'COUNSELOR')) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const { searchParams } = new URL(req.url)
        const status = searchParams.get('status')
        const page = parseInt(searchParams.get('page') || '1')
        const limit = parseInt(searchParams.get('limit') || '10')
        const skip = (page - 1) * limit

        const where = status ? { programStatus: status as any } : {}

        const [patients, total] = await Promise.all([
            prisma.patient.findMany({
                where,
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            phone: true,
                            avatar: true
                        }
                    }
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.patient.count({ where })
        ])

        return NextResponse.json({
            patients,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        })
    } catch (error) {
        console.error('Error fetching patients:', error)
        return NextResponse.json({ error: 'Error al obtener pacientes' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session || session.user?.role !== 'ADMIN') {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const data = await req.json()
        const { email, password, name, phone, dateOfBirth, gender, emergencyContactName, emergencyContactPhone, emergencyRelationship, diagnosis } = data

        const bcrypt = require('bcryptjs')
        const hashedPassword = await bcrypt.hash(password, 10)

        const patient = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                phone,
                role: 'PATIENT',
                patient: {
                    create: {
                        dateOfBirth: new Date(dateOfBirth),
                        gender,
                        emergencyContactName,
                        emergencyContactPhone,
                        emergencyRelationship,
                        diagnosis: diagnosis || [],
                        sobrietyDate: new Date()
                    }
                }
            },
            include: {
                patient: true
            }
        })

        return NextResponse.json({ patient }, { status: 201 })
    } catch (error: any) {
        console.error('Error creating patient:', error)
        return NextResponse.json({ error: error.message || 'Error al crear paciente' }, { status: 500 })
    }
}