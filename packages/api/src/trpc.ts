import { initTRPC, TRPCError } from '@trpc/server'
import superjson from 'superjson'
import type { Database } from '@vitrio/db'

// ─────────────────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────────────────

export interface TRPCContext {
    db: Database
    session: {
        userId: string
        email: string
        role: string
    } | null
}

// ─────────────────────────────────────────────────────────
// tRPC Init
// ─────────────────────────────────────────────────────────

const t = initTRPC.context<TRPCContext>().create({
    transformer: superjson,
    errorFormatter({ shape }) {
        return shape
    },
})

export const router = t.router
export const publicProcedure = t.procedure
export const middleware = t.middleware

// Protected procedure — requires authenticated session
const enforceAuth = middleware(({ ctx, next }) => {
    if (!ctx.session) {
        throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Not authenticated' })
    }
    return next({ ctx: { ...ctx, session: ctx.session } })
})

export const protectedProcedure = t.procedure.use(enforceAuth)

// Admin procedure — requires admin role
const enforceAdmin = middleware(({ ctx, next }) => {
    if (!ctx.session || ctx.session.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' })
    }
    return next({ ctx: { ...ctx, session: ctx.session } })
})

export const adminProcedure = t.procedure.use(enforceAdmin)
