import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token
        const path = req.nextUrl.pathname

        // Redirigir a login si no está autenticado
        if (!token && !path.startsWith('/auth') && !path.startsWith('/api/auth')) {
            return NextResponse.redirect(new URL('/auth', req.url))
        }

        // Proteger rutas de admin
        if (path.startsWith('/admin') && token?.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/paciente', req.url))
        }

        // Proteger rutas de consejero
        if (path.startsWith('/consejero') && token?.role !== 'COUNSELOR' && token?.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/paciente', req.url))
        }

        // Proteger rutas de paciente
        if (path.startsWith('/paciente') && token?.role !== 'PATIENT') {
            return NextResponse.redirect(new URL('/admin', req.url))
        }

        return NextResponse.next()
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token
        },
    }
)

export const config = {
    matcher: [
        '/admin/:path*',
        '/paciente/:path*',
        '/consejero/:path*',
        '/api/patients/:path*',
        '/api/sessions/:path*',
        '/api/journal/:path*',
        '/api/goals/:path*',
        '/api/progress/:path*',
        '/api/community/:path*',
    ]
}
