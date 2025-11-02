import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(req: NextRequest) {
    try {
        const { email, password, name, phone } = await req.json()

        // Validar que el email no exista
        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json(
                { error: 'El email ya está registrado' },
                { status: 400 }
            )
        }

        // Hash de la contraseña
        const hashedPassword = await bcrypt.hash(password, 10)

        // Crear usuario como PACIENTE por defecto
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                phone,
                role: 'PATIENT',
                patient: {
                    create: {
                        dateOfBirth: new Date('2000-01-01'), // Placeholder
                        gender: 'PREFER_NOT_TO_SAY',
                        emergencyContactName: 'Por definir',
                        emergencyContactPhone: 'Por definir',
                        emergencyRelationship: 'Por definir',
                        sobrietyDate: new Date()
                    }
                }
            }
        })

        return NextResponse.json(
            { message: 'Usuario creado exitosamente', userId: user.id },
            { status: 201 }
        )
    } catch (error: any) {
        console.error('Error en registro:', error)
        return NextResponse.json(
            { error: 'Error al crear usuario' },
            { status: 500 }
        )
    }
}
