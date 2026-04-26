import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verify } from '@/lib/session'

export async function middleware(request: NextRequest) {
    const isLoginPage = request.nextUrl.pathname.startsWith('/login')
    const authCookie = request.cookies.get('achadou_admin_auth')

    // Cryptographically verify the JWT to prevent cookie spoofing
    const isValidSession = authCookie ? await verify(authCookie.value) : null

    if (!isValidSession && !isLoginPage) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    if (isValidSession && isLoginPage) {
        return NextResponse.redirect(new URL('/', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
