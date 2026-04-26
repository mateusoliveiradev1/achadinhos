const urls = [
    "https://http2.mlstatic.com/D_Q_NP_680991-MLA95497804976_102025-R.webp",
    "https://http2.mlstatic.com/D_NQ_NP_2X_680991-MLA95497804976_102025-F.webp",
    "https://http2.mlstatic.com/D_Q_NP_731042-MLA95937615253_102025-R.webp",
    "https://http2.mlstatic.com/D_NQ_NP_2X_731042-MLA95937615253_102025-F.webp"
]

const seenIds = new Set<string>()
const finalUrls: string[] = []

for (const src of urls) {
    let hdSrc = src.replace('http:', 'https:')
    const coreIdMatch = hdSrc.match(/([0-9]+-ML[A-Z][0-9]+_[0-9]+)/)
    const coreId = coreIdMatch ? coreIdMatch[1] : hdSrc

    if (!seenIds.has(coreId)) {
        seenIds.add(coreId)
        hdSrc = hdSrc.replace(/\/D_[A-Za-z0-9_]+_([0-9]+-ML[A-Z0-9_]+)-[A-Za-z]\./, '/D_NQ_NP_2X_$1-F.')
        finalUrls.push(hdSrc)
    }
}

console.log(finalUrls)
