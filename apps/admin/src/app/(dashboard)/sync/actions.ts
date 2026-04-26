'use server'

import { validateServerEnv } from '@vitrio/config'
import { createDb } from '@vitrio/db'
import { syncJobs } from '@vitrio/db/schema'
import { QueueClient } from '@vitrio/integrations'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'

export async function triggerSyncAction(
    marketplace: 'mercadolivre' | 'amazon' | 'shopee' | 'magalu',
    query: string
) {
    try {
        const env = validateServerEnv(process.env as Record<string, string>)
        const db = createDb(env.DATABASE_URL)
        const queue = new QueueClient({ token: env.QSTASH_TOKEN })

        // Enqueue Job in DB
        const [job] = await db
            .insert(syncJobs)
            .values({
                type: 'full_sync',
                marketplace,
                status: 'pending',
            })
            .returning()

        if (!job) {
            throw new Error('Failed to create sync job record in database.')
        }

        // Publish to Upstash QStash or run locally if returning to localhost
        const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3001'
        const webhookUrl = `${adminUrl}/api/webhooks/qstash`

        if (adminUrl.includes('localhost')) {
            // Local dev bypass: send a background fetch to our own API 
            // without waiting for it to finish, simulating a webhook.
            fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ jobId: job.id, marketplace, type: 'full_sync', query, limit: 20 })
            }).catch(err => console.error('Local bypass fetch failed:', err))

        } else {
            // Production QStash path
            const result = await queue.publishJSON({
                url: webhookUrl,
                body: { jobId: job.id, marketplace, type: 'full_sync', query, limit: 20 },
                retries: 3
            })

            if (!result.ok) {
                await db
                    .update(syncJobs)
                    .set({ status: 'failed', errorMessage: result.error.message })
                    .where(eq(syncJobs.id, job.id))
                throw new Error(`Failed to enqueue job in QStash: ${result.error.message}`)
            }
        }

        revalidatePath('/sync')
        return { success: true, jobId: job.id }
    } catch (error) {
        console.error('Trigger Sync Action Error:', error)
        return { success: false, error: String(error) }
    }
}

export async function clearSyncHistoryAction() {
    try {
        const env = validateServerEnv(process.env as Record<string, string>)
        const db = createDb(env.DATABASE_URL)

        await db.delete(syncJobs)
        revalidatePath('/sync')
        return { success: true }
    } catch (error) {
        console.error('Clear Sync History Error:', error)
        return { success: false, error: String(error) }
    }
}
