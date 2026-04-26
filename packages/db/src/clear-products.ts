import { createDb } from './client'
import { products, redirectEvents, featuredSlots, affiliateLinks } from './schema/index'

function getDatabaseUrl(): string {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
        throw new Error('DATABASE_URL not set')
    }
    return databaseUrl
}

const DATABASE_URL = getDatabaseUrl()

async function clearProducts() {
    console.log('Connecting to DB...')
    const db = createDb(DATABASE_URL)

    console.log('Deleting from redirect_events, featured_slots, affiliate_links...')
    await db.delete(redirectEvents)
    await db.delete(featuredSlots)
    await db.delete(affiliateLinks)

    console.log('Deleting all products...')
    await db.delete(products)

    console.log('Products successfully cleared.')
    process.exit(0)
}

clearProducts().catch((err) => {
    console.error(err)
    process.exit(1)
})
