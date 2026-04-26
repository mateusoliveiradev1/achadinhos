import { Client } from '@upstash/qstash'
import { createLogger, Ok, Err, type Result } from '@vitrio/shared'

const logger = createLogger('qstash')

export interface QueueClientConfig {
    token?: string
}

export interface PublishOptions {
    url: string
    body: unknown
    delay?: number
    retries?: number
}

export class QueueClient {
    private client: Client | null = null

    constructor(config: QueueClientConfig) {
        if (config.token) {
            this.client = new Client({ token: config.token })
        } else {
            logger.warn('QSTASH_TOKEN not provided. Queue operations will be skipped or simulated.')
        }
    }

    async publishJSON(options: PublishOptions): Promise<Result<string, Error>> {
        if (!this.client) {
            logger.warn('Simulating queue publish due to missing QSTASH_TOKEN', { url: options.url })
            return Ok('simulated-message-id')
        }

        try {
            const res = await this.client.publishJSON({
                url: options.url,
                body: options.body,
                delay: options.delay,
                retries: options.retries ?? 3,
            })
            return Ok(res.messageId)
        } catch (error) {
            logger.error('Failed to publish message to QStash', { error })
            return Err(error instanceof Error ? error : new Error(String(error)))
        }
    }
}
