import { z } from 'zod'

// ─────────────────────────────────────────────────────────
// Environment Validation
// ─────────────────────────────────────────────────────────

const serverEnvSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    DATABASE_URL: z.string().url(),
    UPSTASH_REDIS_REST_URL: z.string().url().optional(),
    UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
    AUTH_SECRET: z.string().min(32),
    AUTH_URL: z.string().url().optional(),
    ML_APP_ID: z.string().optional(),
    ML_CLIENT_SECRET: z.string().optional(),
    ML_ACCESS_TOKEN: z.string().optional(),
    QSTASH_TOKEN: z.string().optional(),
})

const clientEnvSchema = z.object({
    NEXT_PUBLIC_SITE_URL: z.string().url(),
    NEXT_PUBLIC_SITE_NAME: z.string().default('Vitrio'),
    NEXT_PUBLIC_ADMIN_URL: z.string().url().optional(),
})

export type ServerEnv = z.infer<typeof serverEnvSchema>
export type ClientEnv = z.infer<typeof clientEnvSchema>

export function validateServerEnv(env: Record<string, string | undefined>): ServerEnv {
    const result = serverEnvSchema.safeParse(env)
    if (!result.success) {
        const formatted = result.error.flatten().fieldErrors
        throw new Error(`❌ Invalid server environment variables:\n${JSON.stringify(formatted, null, 2)}`)
    }
    return result.data
}

export function validateClientEnv(env: Record<string, string | undefined>): ClientEnv {
    const result = clientEnvSchema.safeParse(env)
    if (!result.success) {
        const formatted = result.error.flatten().fieldErrors
        throw new Error(`❌ Invalid client environment variables:\n${JSON.stringify(formatted, null, 2)}`)
    }
    return result.data
}
