import { scrapeSearchResults, scrapeProductDetail } from './src/providers/mercadolivre/scraper'

async function test() {
    const results = await scrapeSearchResults('iphone 15', 1)
    if (results.length > 0) {
        console.log('Got result URL:', results[0].permalink)
        const detail = await scrapeProductDetail(results[0].permalink, results[0].id)
        console.log(JSON.stringify(detail, null, 2))
    }
}

test()
