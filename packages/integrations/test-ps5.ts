import { scrapeSearchResults, scrapeProductDetail } from './src/providers/mercadolivre/scraper'

async function test() {
    const results = await scrapeSearchResults('ps5', 1)
    if (results.length > 0) {
        console.log('Got result URL:', results[0].permalink)
        console.log('Search Thumbnail:', results[0].thumbnailUrl)
        const detail = await scrapeProductDetail(results[0].permalink, results[0].id)
        if (detail) {
            console.log('Detail Images:', detail.images.slice(0, 3))
        }
    }
}
test()
