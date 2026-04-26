import * as cheerio from 'cheerio'
import { writeFileSync } from 'fs'

async function fetchPage(url: string): Promise<string> {
    const response = await fetch(url, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        }
    })
    return response.text()
}

async function getImages() {
    const url = 'https://www.mercadolivre.com.br/apple-iphone-15-128-gb-preto-distribuidor-autorizado/p/MLB1027172677'
    const rawHtml = await fetchPage(url)
    const $ = cheerio.load(rawHtml)

    const originalUrls: string[] = []
    const finalUrls: string[] = []

    $('figure img, [class*="gallery"] img, [class*="picture"] img').each((_, el) => {
        const src = $(el).attr('data-zoom') || $(el).attr('data-src') || $(el).attr('src') || ''
        if (src && src.includes('http2.mlstatic.com') && !src.includes('banner')) {
            let hdSrc = src.replace('http:', 'https:')
            hdSrc = hdSrc.replace(/-[A-Z]\.(jpg|webp|png)$/i, '-F.webp')

            originalUrls.push(src)
            if (!finalUrls.includes(hdSrc)) {
                finalUrls.push(hdSrc)
            }
        }
    })

    writeFileSync('out.json', JSON.stringify({ originalUrls, finalUrls }, null, 2))
}

getImages()
