// ─────────────────────────────────────────────────────────
// Mercado Livre HTTP Client
// ─────────────────────────────────────────────────────────

import { Ok, Err, type Result, createLogger, sleep } from '@vitrio/shared'
import type { MLItemResponse, MLSearchResponse } from './dtos'

const logger = createLogger('ml-client')
const ML_API_BASE = 'https://api.mercadolibre.com'
const MAX_RETRIES = 3
const RETRY_DELAY_MS = 1000

export interface MLClientConfig {
    accessToken?: string
    appId?: string
    clientSecret?: string
}

export class MLClient {
    private config: MLClientConfig

    constructor(config: MLClientConfig = {}) {
        this.config = config
    }

    private get headers(): Record<string, string> {
        const h: Record<string, string> = {
            'Content-Type': 'application/json',
            'User-Agent': 'Vitrio/1.0 (contact@vitrio.com)',
        }
        if (this.config.accessToken) {
            h['Authorization'] = `Bearer ${this.config.accessToken}`
        }
        return h
    }

    private async ensureAuthenticated(): Promise<void> {
        if (this.config.accessToken) return

        if (!this.config.appId || !this.config.clientSecret) {
            logger.warn('No accessToken, appId, or clientSecret provided. ML API calls might fail with 403 Forbidden.')
            return
        }

        logger.info('Solicitando token client_credentials para o Mercado Livre...')
        const response = await fetch(`${ML_API_BASE}/oauth/token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json',
            },
            body: new URLSearchParams({
                grant_type: 'client_credentials',
                client_id: this.config.appId,
                client_secret: this.config.clientSecret,
            })
        })

        if (!response.ok) {
            const errBody = await response.text()
            logger.error('Falha ao gerar token client_credentials', { status: response.status, body: errBody })
            throw new Error(`Auth failed: ${response.status} - ${errBody}`)
        }

        const data = await response.json()
        this.config.accessToken = data.access_token
        logger.info('ML access token obtido com sucesso via client_credentials.')
    }

    private async fetchWithRetry<T>(url: string, options: { skipAuth?: boolean; retries?: number } = {}): Promise<Result<T, Error>> {
        const { skipAuth = false, retries = MAX_RETRIES } = options

        if (!skipAuth) {
            await this.ensureAuthenticated()
        }

        const requestHeaders: Record<string, string> = {
            'Content-Type': 'application/json',
            'User-Agent': 'Vitrio/1.0 (contact@vitrio.com)',
        }

        // Only add auth header if not skipping auth AND we have a token
        if (!skipAuth && this.config.accessToken) {
            requestHeaders['Authorization'] = `Bearer ${this.config.accessToken}`
        }

        for (let attempt = 1; attempt <= retries; attempt++) {
            try {
                const response = await fetch(url, { headers: requestHeaders })

                if (response.status === 429) {
                    const retryAfter = Number(response.headers.get('retry-after') || '2')
                    logger.warn('Rate limited', { url, retryAfter, attempt })
                    await sleep(retryAfter * 1000)
                    continue
                }

                if (!response.ok) {
                    const body = await response.text()
                    logger.error('API error', { url, status: response.status, body })
                    if (attempt === retries) {
                        return Err(new Error(`ML API error: ${response.status} — ${body}`))
                    }
                    await sleep(RETRY_DELAY_MS * attempt)
                    continue
                }

                const data = (await response.json()) as T
                return Ok(data)
            } catch (error) {
                logger.error('Fetch error', { url, attempt, error: String(error) })
                if (attempt === retries) {
                    return Err(error instanceof Error ? error : new Error(String(error)))
                }
                await sleep(RETRY_DELAY_MS * attempt)
            }
        }

        return Err(new Error('Max retries exceeded'))
    }

    async getItem(itemId: string): Promise<Result<MLItemResponse, Error>> {
        return this.fetchWithRetry<MLItemResponse>(`${ML_API_BASE}/items/${itemId}`)
    }

    async search(
        query: string,
        options: { limit?: number; offset?: number; categoryId?: string } = {},
    ): Promise<Result<MLSearchResponse, Error>> {
        const params = new URLSearchParams({ q: query })
        if (options.limit) params.set('limit', String(options.limit))
        if (options.offset) params.set('offset', String(options.offset))
        if (options.categoryId) params.set('category', options.categoryId)

        const url = `${ML_API_BASE}/sites/MLB/search?${params.toString()}`

        // Strategy: Try public search first (no auth token).
        // ML's PolicyAgent blocks client_credentials tokens on the search endpoint.
        // If public also fails, try with auth as a last resort.
        logger.info('Tentando busca pública no ML (sem token)...', { query })
        const publicResult = await this.fetchWithRetry<MLSearchResponse>(url, { skipAuth: true, retries: 2 })

        if (publicResult.ok) {
            return publicResult
        }

        // Public failed — try with auth as fallback
        logger.warn('Busca pública falhou, tentando com token autenticado...', { query })
        return this.fetchWithRetry<MLSearchResponse>(url, { skipAuth: false, retries: 2 })
    }
}
