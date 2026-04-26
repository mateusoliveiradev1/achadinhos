import { createDb } from './client'
import { products, productImages } from './schema/index'

function getDatabaseUrl(): string {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
        throw new Error('DATABASE_URL not set')
    }
    return databaseUrl
}

const DATABASE_URL = getDatabaseUrl()

async function checkDb() {
    const db = createDb(DATABASE_URL)
    const allProducts = await db.query.products.findMany({
        with: {
            images: true
        }
    })
    console.log(`Found ${allProducts.length} products.`)
    const sampleProduct = allProducts[0]
    if (sampleProduct) {
        console.log('Sample product:', {
            title: sampleProduct.title,
            thumbnailUrl: sampleProduct.thumbnailUrl,
            imagesCount: sampleProduct.images.length,
            firstImage: sampleProduct.images[0]
        })
    }
}

checkDb().catch(console.error).finally(() => process.exit(0))
