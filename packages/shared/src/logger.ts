// ─────────────────────────────────────────────────────────
// Logger — Structured logging abstraction
// ─────────────────────────────────────────────────────────

export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

export interface LogContext {
    [key: string]: unknown
}

export interface Logger {
    debug(message: string, context?: LogContext): void
    info(message: string, context?: LogContext): void
    warn(message: string, context?: LogContext): void
    error(message: string, context?: LogContext): void
}

function formatLog(level: LogLevel, message: string, context?: LogContext): string {
    const timestamp = new Date().toISOString()
    const base = { timestamp, level, message, ...context }
    return JSON.stringify(base)
}

export function createLogger(namespace: string): Logger {
    return {
        debug(message, context) {
            if (process.env.NODE_ENV === 'development') {
                console.warn(formatLog('debug', `[${namespace}] ${message}`, context))
            }
        },
        info(message, context) {
            console.warn(formatLog('info', `[${namespace}] ${message}`, context))
        },
        warn(message, context) {
            console.warn(formatLog('warn', `[${namespace}] ${message}`, context))
        },
        error(message, context) {
            console.error(formatLog('error', `[${namespace}] ${message}`, context))
        },
    }
}
