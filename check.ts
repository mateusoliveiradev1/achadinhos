import { createDb } from './packages/db/src/index'
import { categories } from './packages/db/src/schema/index'
import * as dotenv from 'dotenv'

dotenv.config()

async function main() {
    const db = createDb(process.env.DATABASE_URL!)
    const cats = await db.select().from(categories)
    for (const c of cats) {
        console.log(`[${c.name}] -> slug: '${c.slug}', ID: ${c.id}`)
    }
    process.exit(0)
}
main()
