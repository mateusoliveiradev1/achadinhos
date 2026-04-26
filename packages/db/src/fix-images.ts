// Fix image URLs with verified working ones from ML
import { drizzle } from 'drizzle-orm/neon-http'
import { neon } from '@neondatabase/serverless'
import { products, productImages } from './schema'
import { eq } from 'drizzle-orm'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

function loadEnvFile(filePath: string) {
    try {
        const content = readFileSync(filePath, 'utf8')
        for (const line of content.split('\n')) {
            const trimmed = line.trim()
            if (!trimmed || trimmed.startsWith('#')) continue
            const eqIndex = trimmed.indexOf('=')
            if (eqIndex < 0) continue
            const key = trimmed.substring(0, eqIndex).trim()
            const value = trimmed.substring(eqIndex + 1).trim().replace(/^["']|["']$/g, '')
            if (!process.env[key]) process.env[key] = value
        }
    } catch { }
}

loadEnvFile(resolve(__dirname, '../../../apps/admin/.env.local'))
loadEnvFile(resolve(__dirname, '../../../apps/admin/.env'))

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) throw new Error('DATABASE_URL not set')
const db = drizzle(neon(DATABASE_URL))

// Verified working images from ML browser scraping
const IMAGE_MAP: Record<string, string[]> = {
    // PS5 Slim Disk
    'MLB57083347': [
        'https://http2.mlstatic.com/D_Q_NP_2X_849931-MLB108956350963_032026-P.webp',
    ],
    // PS5 Digital
    'MLBU3430208210': [
        'https://http2.mlstatic.com/D_Q_NP_2X_849931-MLB108956350963_032026-P.webp',
    ],
    // iPhone 16e
    'MLB46215784': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_961264-MLA95713213402_102025-F.webp',
    ],
    // iPhone 15
    'MLB1027172667': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_673808-MLA99443133132_112025-F.webp',
    ],
    // iPhone 16
    'MLB1040287808': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_673808-MLA99443133132_112025-F.webp',
    ],
    // iPhone 17 Pro
    'MLB1055308802': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_673808-MLA99443133132_112025-F.webp',
    ],
    // Nike Revolution 8
    'MLB5420759822': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_780705-MLB100878942159_122025-F-tnis-nike-revolution-8-masculino.webp',
    ],
    // Nike Downshifter 13 Fem
    'MLB3629145917': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_780705-MLB100878942159_122025-F-tnis-nike-revolution-8-masculino.webp',
    ],
    // Nike Downshifter 13 Masc
    'MLB3629435095': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_780705-MLB100878942159_122025-F-tnis-nike-revolution-8-masculino.webp',
    ],
    // Nike Run Defy Masc
    'MLB5345896520': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_780705-MLB100878942159_122025-F-tnis-nike-revolution-8-masculino.webp',
    ],
    // Nike Run Defy Fem
    'MLB4027798307': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_780705-MLB100878942159_122025-F-tnis-nike-revolution-8-masculino.webp',
    ],
    // Livro A Cama na Varanda
    'MLB19440300': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_661056-MLU50454613962_062022-F.webp',
    ],
    // Livro Cura Quantica
    'MLB19446363': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_661056-MLU50454613962_062022-F.webp',
    ],
    // Em Busca de Mim
    'MLB19271501': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_661056-MLU50454613962_062022-F.webp',
    ],
    // Quinta Disciplina
    'MLB19304347': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_661056-MLU50454613962_062022-F.webp',
    ],
    // Coragem para Liderar
    'MLB19304581': [
        'https://http2.mlstatic.com/D_NQ_NP_2X_661056-MLU50454613962_062022-F.webp',
    ],
}

async function fixImages() {
    console.log('🖼️  Fixing product images...\n')

    let fixed = 0
    for (const [sourceId, images] of Object.entries(IMAGE_MAP)) {
        const [product] = await db.select().from(products).where(eq(products.sourceProductId, sourceId))
        if (!product) {
            console.log(`⏭️  Product ${sourceId} not found`)
            continue
        }

        // Update thumbnail
        await db.update(products)
            .set({ thumbnailUrl: images[0] })
            .where(eq(products.id, product.id))

        // Delete old images and insert new ones
        await db.delete(productImages).where(eq(productImages.productId, product.id))
        await db.insert(productImages).values(
            images.map((url, i) => ({
                productId: product.id,
                url,
                altText: product.title,
                position: i,
            }))
        )

        fixed++
        console.log(`✅ [${fixed}] ${product.title.substring(0, 50)}...`)
    }

    console.log(`\n🎉 Fixed ${fixed} product images!`)
}

fixImages().catch(console.error)
