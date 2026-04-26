// ─────────────────────────────────────────────────────────
// Result<T, E> — Railway-oriented error handling
// ─────────────────────────────────────────────────────────

export type Result<T, E = Error> =
    | { ok: true; value: T }
    | { ok: false; error: E }

export function Ok<T>(value: T): Result<T, never> {
    return { ok: true, value }
}

export function Err<E>(error: E): Result<never, E> {
    return { ok: false, error }
}

export function isOk<T, E>(result: Result<T, E>): result is { ok: true; value: T } {
    return result.ok
}

export function isErr<T, E>(result: Result<T, E>): result is { ok: false; error: E } {
    return !result.ok
}

export function unwrap<T, E>(result: Result<T, E>): T {
    if (result.ok) return result.value
    throw result.error instanceof Error ? result.error : new Error(String(result.error))
}

export function mapResult<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
    if (result.ok) return Ok(fn(result.value))
    return result
}
