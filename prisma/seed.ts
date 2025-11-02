import { PrismaClient, Role } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Iniciando seed...')

    // Limpiar base de datos
    await prisma.user.deleteMany()

    // Hash de contraseña por defecto
    const hashedPassword = await bcrypt.hash('demo123', 10)

    // Crear Admin
    const admin = await prisma.user.create({
        data: {
            email: 'admin@rehabilitandocorazones.org',
            password: hashedPassword,
            name: 'Administrador',
            role: Role.ADMIN,
            phone: '300-000-0000',
        }
    })

    // Crear Consejero
    const counselor = await prisma.user.create({
        data: {
            email: 'consejero@rehabilitandocorazones.org',
            password: hashedPassword,
            name: 'Dra. María García',
            role: Role.COUNSELOR,
            phone: '300-111-1111',
            counselor: {
                create: {
                    specialization: ['Adicciones', 'Salud Mental'],
                    license: 'PSI-12345',
                    yearsExperience: 10,
                }
            }
        }
    })

    // Crear Paciente de prueba
    const patient = await prisma.user.create({
        data: {
            email: 'paciente@ejemplo.com',
            password: hashedPassword,
            name: 'Juan Pérez',
            role: Role.PATIENT,
            phone: '300-222-2222',
            patient: {
                create: {
                    dateOfBirth: new Date('1990-01-01'),
                    gender: 'MALE',
                    emergencyContactName: 'María Pérez',
                    emergencyContactPhone: '300-333-3333',
                    emergencyRelationship: 'Hermana',
                    sobrietyDate: new Date(Date.now() - 127 * 24 * 60 * 60 * 1000), // 127 días atrás
                    diagnosis: ['Dependencia de alcohol'],
                    programStatus: 'ACTIVE',
                }
            }
        }
    })

    // Crear algunos recursos
    await prisma.resource.createMany({
        data: [
            {
                title: 'Manejo de Ansiedad',
                description: 'Técnicas efectivas para manejar la ansiedad',
                content: 'Contenido del recurso...',
                category: 'MENTAL_HEALTH',
                type: 'ARTICLE',
                slug: 'manejo-de-ansiedad',
                isPublic: true,
            },
            {
                title: 'Prevención de Recaídas',
                description: 'Estrategias para prevenir recaídas',
                content: 'Contenido del recurso...',
                category: 'RELAPSE_PREVENTION',
                type: 'VIDEO',
                slug: 'prevencion-recaidas',
                isPublic: true,
            }
        ]
    })

    console.log('✅ Seed completado!')
    console.log('📧 Admin: admin@rehabilitandocorazones.org')
    console.log('📧 Consejero: consejero@rehabilitandocorazones.org')
    console.log('📧 Paciente: paciente@ejemplo.com')
    console.log('🔑 Password para todos: demo123')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
