// ─────────────────────────────────────────────────────────
// tRPC HTTP Handler for Next.js App Router
// ─────────────────────────────────────────────────────────

import { fetchRequestHandler } from '@trpc/server/adapters/fetch'
import { appRouter } from '@vitrio/api'
import type { TRPCContext } from '@vitrio/api'
import { createDb } from '@vitrio/db'

import { cookies } from 'next/headers'
import { jwtVerify } from 'jose'

const db = createDb(process.env.DATABASE_URL!)
const authSecret = process.env.AUTH_SECRET

if (!authSecret) {
    throw new Error('AUTH_SECRET not set')
}

const secret = new TextEncoder().encode(authSecret)

async function verifyToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, secret)
        return payload
    } catch (e) {
        return null
    }
}

async function createContext(): Promise<TRPCContext> {
    const cookieStore = await cookies()
    const authCookie = cookieStore.get('achadou_admin_auth')
    let session = null

    if (authCookie) {
        const payload = await verifyToken(authCookie.value)
        if (payload && payload.role === 'admin') {
            session = {
                userId: 'admin-user',
                email: 'admin@achadou.com.br',
                role: 'admin'
            }
        }
    }

    return {
        db,
        session,
    }
}

function handler(req: Request) {
    return fetchRequestHandler({
        endpoint: '/api/trpc',
        req,
        router: appRouter,
        createContext: () => createContext(),
    })
}

export { handler as GET, handler as POST }
