import { createLogger } from '@vitrio/shared'
import { createDb } from '@vitrio/db'
import { importProduct } from '@vitrio/core'
import { MLClient, mapMLSearchResultToImport } from '@vitrio/integrations'
import { validateServerEnv } from '@vitrio/config'

const logger = createLogger('worker')

async function runSync(query: string, limit: number = 20) {
    logger.info(`Iniciando sincronização para a busca: "${query}" (limite: ${limit})`)

    // Load and validate environment dynamically (works inside Turbo)
    const env = validateServerEnv(process.env as Record<string, string>)
    const db = createDb(env.DATABASE_URL)
    const client = new MLClient({
        accessToken: env.ML_ACCESS_TOKEN,
        appId: env.ML_APP_ID,
        clientSecret: env.ML_CLIENT_SECRET
    })

    // Fetch from ML
    logger.info('Buscando produtos no Mercado Livre...')
    const searchResult = await client.search(query, { limit })

    if (!searchResult.ok) {
        logger.error('Falha ao buscar produtos', { error: searchResult.error })
        return
    }

    const products = searchResult.value.results
    logger.info(`Encontrados ${products.length} produtos. Iniciando importação...`)

    let successCount = 0
    let errorCount = 0

    for (const item of products) {
        try {
            // Map ML Product to Import Input
            const input = mapMLSearchResultToImport(item)
            const result = await importProduct(input, { db })

            if (result.ok) {
                successCount++
                logger.info(`✓ Importado: ${item.title.substring(0, 50)}...`)
            } else {
                errorCount++
                logger.warn(`✗ Falha na importação: ${item.title.substring(0, 50)}`, { error: result.error })
            }
        } catch (error) {
            errorCount++
            logger.error(`✗ Erro inesperado ao importar: ${item.id}`, { error: String(error) })
        }
    }

    logger.info('Sincronização concluída!', {
        totalEncontrado: products.length,
        sucesso: successCount,
        falhas: errorCount,
    })
}

async function main() {
    const args = process.argv.slice(2)
    const query = args.length > 0 ? args.join(' ') : 'iphone'

    await runSync(query, 10)
    process.exit(0)
}

main().catch((error) => {
    logger.error('Worker execution error. Certifique-se de ter um ML_ACCESS_TOKEN válido se estiver recebendo erros 403 Forbidden do Mercado Livre.', { error: String(error) })
})
