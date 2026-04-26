// ─────────────────────────────────────────────────────────
// Mercado Livre Web Scraper Engine
// Fetches real product data from public ML pages
// ─────────────────────────────────────────────────────────

import * as cheerio from 'cheerio'
import { createLogger } from '@vitrio/shared'
import type { MLScrapedProduct, MLSearchPageItem } from './scraper-dtos'

export function mapVitrioCategory(breadcrumbs: string[], title: string): string {
    const root = breadcrumbs.length > 0 ? breadcrumbs[0]?.toLowerCase() ?? '' : ''
    const text = (root + ' ' + title).toLowerCase()

    // 1. Check strict ML roots
    if (root.includes('celular') || root.includes('informática') || root.includes('câmera') || root.includes('eletrônico') || root.includes('game') || root.includes('eletrodoméstico') || root.includes('instrumento')) {
        return 'Eletrônicos'
    }
    if (root.includes('casa') || root.includes('ferramenta') || root.includes('indústria') || root.includes('agro') || root.includes('veículo')) {
        return 'Casa & Deco'
    }
    if (root.includes('roupa') || root.includes('calçado') || root.includes('bolsa') || root.includes('joia') || root.includes('relógio') || root.includes('bebê')) {
        return 'Moda'
    }
    if (root.includes('esporte') || root.includes('fitness') || root.includes('brinquedo')) {
        return 'Esportes'
    }
    if (root.includes('beleza') || root.includes('saúde') || root.includes('cuidado')) {
        return 'Beleza'
    }
    if (root.includes('livro') || root.includes('revista') || root.includes('comic') || root.includes('arte') || root.includes('música') || root.includes('filme')) {
        return 'Livros'
    }

    // 2. Fallback regex on Title
    if (text.match(/iphone|celular|smartphone|eletr|tv\b|pc|notebook|fone|laptop|gamer|ps5|playstation|console/)) return 'Eletrônicos'
    if (text.match(/casa|móvel|movel|sofá|decora|cozinha|cama/)) return 'Casa & Deco'
    if (text.match(/roupa|camis|tênis|tenis|moda|sapato|vestido|calça|jaqueta/)) return 'Moda'
    if (text.match(/esport|futebol|muscula|bicicleta|suplemento|whey/)) return 'Esportes'
    if (text.match(/belez|maquia|perfum|cabelo|skincare|creme/)) return 'Beleza'
    if (text.match(/livro|mang[aá]|quadrinho|hq|kindle/)) return 'Livros'

    // 3. Absolute catch-all
    return 'Casa & Deco'
}

const logger = createLogger('ml-scraper')
// ... (Skipping unchanged lines, I will use multi-replacement or let replace_file_content smartly place it)

const USER_AGENTS = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2.1 Safari/605.1.15',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:122.0) Gecko/20100101 Firefox/122.0',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edge/120.0.0.0 Safari/537.36'
]

const getRandomUA = () => USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)] as string

const ML_SEARCH_BASE = 'https://lista.mercadolivre.com.br'
const ML_PRODUCT_BASE = 'https://www.mercadolivre.com.br'

async function fetchPage(url: string): Promise<string> {
    const response = await fetch(url, {
        headers: {
            'User-Agent': getRandomUA(),
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
            'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
            'Sec-Fetch-User': '?1',
            'Upgrade-Insecure-Requests': '1',
            'Pragma': 'no-cache',
            'Cache-Control': 'no-cache'
        },
    })

    if (!response.ok) {
        throw new Error(`HTTP ${response.status} fetching ${url}`)
    }

    return response.text()
}

function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
}

// ─────────────────────────────────────────
// SEARCH: Extract product links from search results
// ─────────────────────────────────────────

export async function scrapeSearchResults(
    query: string,
    limit: number = 10,
): Promise<MLSearchPageItem[]> {
    const searchUrl = `${ML_SEARCH_BASE}/${encodeURIComponent(query)}`
    logger.info(`Scraping search: ${searchUrl}`)

    const html = await fetchPage(searchUrl)
    const $ = cheerio.load(html)

    const items: MLSearchPageItem[] = []

    // ML uses <ol> with <li> items containing product cards
    // Each product link contains the MLB ID in the href
    $('a[href*="/MLB-"], a[href*="MLB"]').each((_, el) => {
        if (items.length >= limit) return false

        const $el = $(el)
        const href = ($el.attr('href') || '').trim()

        // Extract MLB ID from URL
        const idMatch = href.match(/MLB-?(\d+)/)
        if (!idMatch) return

        const id = `MLB${idMatch[1]}`

        // Skip if we already have this ID
        if (items.some(i => i.id === id)) return

        // Try to find the product card container
        const $card = $el.closest('li, div[class*="result"], div[class*="item"]')
        const $parent = $card.length ? $card : $el.parent()

        // Extract title
        const title = $el.attr('title') ||
            $parent.find('h2, h3, [class*="title"]').first().text().trim() ||
            $el.text().trim()

        if (!title || title.length < 5) return

        // Extract price - look for price text in the card
        const priceText = $parent.find('[class*="price"] [class*="fraction"], [class*="andes-money-amount__fraction"]').first().text().trim()
        const price = priceText ? parseFloat(priceText.replace(/\./g, '').replace(',', '.')) : 0

        if (price <= 0) return

        // Extract original price
        const origPriceText = $parent.find('[class*="previous"] [class*="fraction"], s [class*="fraction"]').first().text().trim()
        const originalPrice = origPriceText ? parseFloat(origPriceText.replace(/\./g, '').replace(',', '.')) : null

        // Extract thumbnail and force high rez
        const imgEl = $parent.find('img.ui-search-result-image__image, img.ui-search-item__image, img.andes-carousel-snapped__image').first()
        let rawThumb = imgEl.attr('data-src') || imgEl.attr('src') || ''
        if (!rawThumb) { // Fallback if classes change
            rawThumb = $parent.find('img[src*="http2.mlstatic.com"]').first().attr('src') || ''
        }
        rawThumb = rawThumb.replace('http:', 'https:')
        if (rawThumb) {
            rawThumb = rawThumb.replace(/-[A-Z]\.(jpg|png|webp)$/i, '-O.webp')
        }
        const thumbnailUrl = rawThumb

        // Check free shipping
        const freeShipping = $parent.text().toLowerCase().includes('frete grátis')

        items.push({
            id,
            title,
            price,
            originalPrice,
            permalink: (href.split('?')[0]) || href,
            thumbnailUrl: thumbnailUrl.replace('http:', 'https:'),
            freeShipping,
            sellerName: null,
        })
    })

    logger.info(`Found ${items.length} products from search "${query}"`)
    return items
}

// ─────────────────────────────────────────
// PRODUCT DETAIL: Scrape full product data
// ─────────────────────────────────────────

export async function scrapeProductDetail(
    permalink: string,
    itemId: string,
): Promise<MLScrapedProduct | null> {
    try {
        logger.info(`Scraping product detail: ${itemId}`)

        const html = await fetchPage(permalink)
        const $ = cheerio.load(html)

        // Title
        const title = $('h1').first().text().trim()
        if (!title) {
            logger.warn(`No title found for ${itemId}`)
            return null
        }

        // Price: Look for the main price fraction
        const priceFractions = $('[class*="andes-money-amount__fraction"]')
        let currentPrice = 0
        let originalPrice: number | null = null

        // The first non-previous price is current price
        priceFractions.each((_, el) => {
            const $p = $(el)
            const val = parseFloat($p.text().trim().replace(/\./g, '').replace(',', '.'))
            if (isNaN(val) || val <= 0) return

            // Check if this is inside a "previous price" / crossed-out container
            const isOldPrice = $p.closest('[class*="previous"], s, del').length > 0

            if (isOldPrice && !originalPrice) {
                originalPrice = val
            } else if (!isOldPrice && currentPrice === 0) {
                currentPrice = val
            }
        })

        if (currentPrice <= 0) {
            logger.warn(`No valid price for ${itemId}`)
            return null
        }

        // Discount
        const discountPercent = originalPrice && originalPrice > currentPrice
            ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
            : null

        // Images — ML embeds images in figure tags or data attributes
        const images: string[] = []
        const seenIds = new Set<string>()

        $('figure.ui-pdp-gallery__figure img').each((_, el) => {
            const src = $(el).attr('data-zoom') || $(el).attr('data-src') || $(el).attr('src') || ''
            if (src && src.includes('http2.mlstatic.com') && !src.includes('banner')) {
                let hdSrc = src.replace('http:', 'https:')
                const coreIdMatch = hdSrc.match(/([0-9]+-ML[A-Z0-9]+_[0-9]+)/)
                const coreId = coreIdMatch?.[1] || hdSrc

                if (!seenIds.has(coreId)) {
                    seenIds.add(coreId)
                    // Force Highest Quality
                    hdSrc = hdSrc.replace(/\/D_[A-Za-z0-9_]+_([0-9]+-ML[A-Z0-9_]+)-[A-Za-z]\./, '/D_NQ_NP_2X_$1-F.')
                    images.push(hdSrc)
                }
            }
        })

        // Also check for JSON-LD structured data (ML sometimes embeds it)
        $('script[type="application/ld+json"]').each((_, el) => {
            try {
                const json = JSON.parse($(el).html() || '{}')
                if (json.image) {
                    const imgs = Array.isArray(json.image) ? json.image : [json.image]
                    for (const img of imgs) {
                        if (typeof img === 'string' && !images.includes(img)) {
                            images.push(img.replace('http:', 'https:'))
                        }
                    }
                }
            } catch { /* ignore */ }
        })

        // Thumbnail — first image or a fallback
        const thumbnailUrl = images[0] || ''

        // Description - preserving line breaks
        const $desc = $('[class*="description"] p, [class*="description__content"]').first()
        $desc.find('br').replaceWith('\n')
        const description = $desc.text().trim() || null

        // Rating
        const ratingText = $('[class*="review__rating"], [class*="reviews-rating"]').first().text().trim()
        const rating = ratingText ? parseFloat(ratingText) : null

        // Review count
        const reviewCountText = $('[class*="review__amount"], [class*="reviews-amount"]').first().text().trim()
        const reviewCountMatch = reviewCountText ? reviewCountText.match(/(\d+)/) : null
        const reviewCount = reviewCountMatch ? parseInt(reviewCountMatch[1]!) : 0

        // Seller
        const sellerName = $('[class*="seller__header__title"], [class*="seller-info"] a').first().text().trim() || null

        // Sold quantity
        const soldText = $('[class*="subtitle"]').first().text().trim()
        const soldMatch = soldText ? soldText.match(/(\d[\d.]*)\s*vendido/i) : null
        const soldQuantity = soldMatch && soldMatch[1] ? parseInt(soldMatch[1].replace(/\./g, '')) : null

        // Free shipping
        const freeShipping = $('[class*="shipping"]').text().toLowerCase().includes('grátis') ||
            $('body').text().toLowerCase().includes('frete grátis')

        // Condition
        const conditionText = $('[class*="subtitle"]').first().text().toLowerCase()
        const condition = conditionText.includes('novo') ? 'new' :
            conditionText.includes('usado') ? 'used' : null

        // Category (breadcrumbs)
        const breadcrumbItems: string[] = []
        $('[class*="breadcrumb"] a, nav[aria-label*="bread"] a').each((_, el) => {
            const text = $(el).text().trim()
            if (text) breadcrumbItems.push(text)
        })
        const categoryPath = mapVitrioCategory(breadcrumbItems, title)

        // Attributes from the specs table
        const attributes: { key: string; value: string }[] = []
        $('[class*="specs"] tr, [class*="attribute"] tr, table tr').each((_, el) => {
            const cells = $(el).find('td, th')
            if (cells.length >= 2) {
                const key = $(cells[0]).text().trim()
                const value = $(cells[1]).text().trim()
                if (key && value) {
                    attributes.push({ key, value })
                }
            }
        })

        const product: MLScrapedProduct = {
            id: itemId,
            title,
            currentPrice,
            originalPrice,
            discountPercent,
            currency: 'BRL',
            permalink,
            thumbnailUrl,
            images,
            description,
            rating,
            reviewCount,
            sellerName,
            sellerReputation: null,
            soldQuantity,
            freeShipping,
            condition,
            categoryPath,
            attributes,
        }

        logger.info(`Scraped: "${title}" — R$${currentPrice} (${images.length} images)`)
        return product
    } catch (error) {
        logger.error(`Failed to scrape ${itemId}: ${error}`)
        return null
    }
}

// ─────────────────────────────────────────
// MAIN: Full scrape pipeline
// ─────────────────────────────────────────

export async function scrapeProducts(
    query: string,
    limit: number = 10,
): Promise<MLScrapedProduct[]> {
    // Step 1: Get product list from search
    const searchResults = await scrapeSearchResults(query, limit)

    if (searchResults.length === 0) {
        logger.warn(`No search results for "${query}"`)
        return []
    }

    // Step 2: Scrape each product detail page
    const products: MLScrapedProduct[] = []

    for (const item of searchResults) {
        // Polite delay between requests (800ms-1.5s)
        const randomDelay = 800 + Math.random() * 700
        await delay(randomDelay)

        const detail = await scrapeProductDetail(item.permalink, item.id)

        if (detail) {
            // If detail scrape failed to get images or price, use search data as fallback
            if (detail.images.length === 0 && item.thumbnailUrl) {
                detail.images = [item.thumbnailUrl]
                detail.thumbnailUrl = item.thumbnailUrl
            }
            products.push(detail)
        } else {
            // Fallback: create a minimal product from search data
            products.push({
                id: item.id,
                title: item.title,
                currentPrice: item.price,
                originalPrice: item.originalPrice ?? null,
                discountPercent: item.originalPrice
                    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                    : null,
                currency: 'BRL',
                permalink: item.permalink,
                thumbnailUrl: item.thumbnailUrl,
                images: item.thumbnailUrl ? [item.thumbnailUrl] : [],
                description: null,
                rating: null,
                reviewCount: 0,
                sellerName: item.sellerName,
                sellerReputation: null,
                soldQuantity: null,
                freeShipping: item.freeShipping,
                condition: null,
                categoryPath: null,
                attributes: [],
            })
        }
    }

    logger.info(`Scrape complete: ${products.length}/${searchResults.length} products for "${query}"`)
    return products
}
