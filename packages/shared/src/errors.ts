// ─────────────────────────────────────────────────────────
// Application Error Types
// ─────────────────────────────────────────────────────────

export class AppError extends Error {
    public readonly code: string
    public readonly statusCode: number
    public readonly context?: Record<string, unknown>

    constructor(message: string, code: string, statusCode = 500, context?: Record<string, unknown>) {
        super(message)
        this.name = 'AppError'
        this.code = code
        this.statusCode = statusCode
        this.context = context
    }
}

export class NotFoundError extends AppError {
    constructor(entity: string, id?: string) {
        super(
            id ? `${entity} with id "${id}" not found` : `${entity} not found`,
            'NOT_FOUND',
            404,
            { entity, id },
        )
        this.name = 'NotFoundError'
    }
}

export class ValidationError extends AppError {
    constructor(message: string, context?: Record<string, unknown>) {
        super(message, 'VALIDATION_ERROR', 400, context)
        this.name = 'ValidationError'
    }
}

export class ConflictError extends AppError {
    constructor(message: string, context?: Record<string, unknown>) {
        super(message, 'CONFLICT', 409, context)
        this.name = 'ConflictError'
    }
}

export class IntegrationError extends AppError {
    constructor(provider: string, message: string, context?: Record<string, unknown>) {
        super(`[${provider}] ${message}`, 'INTEGRATION_ERROR', 502, { provider, ...context })
        this.name = 'IntegrationError'
    }
}

export class RateLimitError extends AppError {
    public readonly retryAfterMs: number

    constructor(provider: string, retryAfterMs: number) {
        super(`[${provider}] Rate limited. Retry after ${retryAfterMs}ms`, 'RATE_LIMITED', 429, {
            provider,
            retryAfterMs,
        })
        this.name = 'RateLimitError'
        this.retryAfterMs = retryAfterMs
    }
}

export class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized') {
        super(message, 'UNAUTHORIZED', 401)
        this.name = 'UnauthorizedError'
    }
}
