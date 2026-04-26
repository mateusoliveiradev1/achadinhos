import { createDb } from './client'
import { products } from './schema/index'
import { eq } from 'drizzle-orm'

function getDatabaseUrl(): string {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
        throw new Error('DATABASE_URL not set')
    }
    return databaseUrl
}

const DATABASE_URL = getDatabaseUrl()

async function activateProducts() {
    console.log('Connecting to DB...')
    const db = createDb(DATABASE_URL)

    console.log('Activating all drafted products...')
    const res = await db.update(products).set({ status: 'active' }).where(eq(products.status, 'draft'))

    console.log('Products successfully activated.')
    process.exit(0)
}

activateProducts().catch((err) => {
    console.error(err)
    process.exit(1)
})
