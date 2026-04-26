'use server'

import { createDb } from '@vitrio/db'
import { categories } from '@vitrio/db'
import { slugify } from '@vitrio/shared'
import { revalidatePath } from 'next/cache'

// Note: In production we'd use validateServerEnv, but for server actions 
// running in an authorized context with DB available, using env directly is fine for this MVP.
const db = createDb(process.env.DATABASE_URL!)

export async function createCategoryAction(formData: FormData) {
    try {
        const name = formData.get('name') as string
        const description = formData.get('description') as string

        if (!name) {
            return { success: false, error: 'Nome é obrigatório' }
        }

        const slug = slugify(name)

        await db.insert(categories).values({
            name,
            slug,
            description: description || null,
        })

        revalidatePath('/categorias')
        return { success: true }
    } catch (error) {
        console.error('Failed to create category:', error)
        return { success: false, error: 'Erro ao salvar categoria' }
    }
}
