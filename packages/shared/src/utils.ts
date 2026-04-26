// ─────────────────────────────────────────────────────────
// Common Utilities
// ─────────────────────────────────────────────────────────

/**
 * Generate a URL-safe slug from a string.
 */
export function slugify(text: string): string {
    return text
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
}

/**
 * Format a number as BRL currency.
 */
export function formatCurrency(value: number, currency = 'BRL'): string {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
    }).format(value)
}

/**
 * Calculate discount percentage between original and current price.
 */
export function calculateDiscount(originalPrice: number, currentPrice: number): number {
    if (originalPrice <= 0 || currentPrice >= originalPrice) return 0
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

/**
 * Chunk an array into smaller arrays of a given size.
 */
export function chunk<T>(array: T[], size: number): T[][] {
    const chunks: T[][] = []
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size))
    }
    return chunks
}

/**
 * Wait for a specified number of milliseconds.
 */
export function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Remove undefined keys from an object.
 */
export function compact<T extends Record<string, unknown>>(obj: T): Partial<T> {
    return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>
}

/**
 * Generate a unique ID with optional prefix.
 */
export function generateId(prefix = ''): string {
    const id = crypto.randomUUID()
    return prefix ? `${prefix}_${id}` : id
}
