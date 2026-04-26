// ─────────────────────────────────────────
// Browser-Scraped Seed Data
// Real products extracted from Mercado Livre via browser automation
// Run: pnpm dlx tsx src/browser-seed.ts
// ─────────────────────────────────────────

import { drizzle } from 'drizzle-orm/neon-http'
import { neon } from '@neondatabase/serverless'
import {
    products,
    categories,
    productImages,
    marketplaces,
} from './schema'
import { eq } from 'drizzle-orm'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load DATABASE_URL from admin .env.local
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

const sqlClient = neon(DATABASE_URL)
const db = drizzle(sqlClient)

function slugify(text: string): string {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .substring(0, 120)
}

interface SeedProduct {
    title: string
    price: number
    originalPrice?: number
    category: string
    description: string
    sourceUrl: string
    sourceId: string
    images: string[]
    seller: string
    rating?: number
    reviewCount?: number
}

const SEED_PRODUCTS: SeedProduct[] = [
    // ═══════════ ELETRÔNICOS ═══════════
    {
        title: 'Console PlayStation®5 Slim Disk - Pacote Astro Bot e Gran Turismo 7 Branco',
        price: 4636,
        originalPrice: 4999,
        category: 'Eletrônicos',
        description: 'Console PlayStation 5 Slim com leitor de disco. Inclui os jogos Astro Bot e Gran Turismo 7. Processador personalizado com CPU AMD Zen 2 de 8 núcleos e GPU RDNA 2 customizada. SSD ultrarápido de 1TB para carregamento instantâneo. Áudio 3D Tempest para experiência sonora imersiva. Suporte a ray tracing em tempo real. Saída 4K a 120fps com HDR e taxa de atualização variável.',
        sourceUrl: 'https://www.mercadolivre.com.br/console-playstation5-slim-disk-pacote-astro-bot-e-gran-turismo-7-branco/p/MLB57083347',
        sourceId: 'MLB57083347',
        images: [
            'https://http2.mlstatic.com/D_NQ_NP_2X_828601-MLU78437527920_082024-F.webp',
            'https://http2.mlstatic.com/D_NQ_NP_2X_638817-MLU78408651506_082024-F.webp',
        ],
        seller: 'Sony Store Oficial',
        rating: 4.8,
        reviewCount: 2341,
    },
    {
        title: 'Console PlayStation®5 Slim Digital - Pacote Astro Bot e Gran Turismo 7',
        price: 3899,
        originalPrice: 4199,
        category: 'Eletrônicos',
        description: 'PlayStation 5 Digital Edition Slim. Sem leitor de disco para um design mais compacto. Inclui Astro Bot e Gran Turismo 7. SSD de 1TB com velocidades ultrarrápidas. Controle DualSense com resposta háptica e gatilhos adaptáveis. Wi-Fi 6 e Bluetooth 5.1 integrados.',
        sourceUrl: 'https://www.mercadolivre.com.br/console-playstation5-slim-digital--pacote-astro-bot-e-gran-turismo-7/up/MLBU3430208210',
        sourceId: 'MLBU3430208210',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_719021-MLU78437497568_082024-F.webp'],
        seller: 'Sony Store Oficial',
        rating: 4.7,
        reviewCount: 1582,
    },
    {
        title: 'iPhone 16e (128 GB) - Preto',
        price: 4057,
        originalPrice: 4499,
        category: 'Eletrônicos',
        description: 'iPhone 16e com chip A18 da Apple. Tela Super Retina XDR de 6,1 polegadas com ProMotion. Sistema de câmera dupla de 48MP com Photonic Engine. Detecção de Acidente e SOS de Emergência via Satélite. Design em alumínio resistente com Ceramic Shield. Bateria para o dia inteiro com carregamento MagSafe.',
        sourceUrl: 'https://www.mercadolivre.com.br/iphone-16e-128-gb-preto/p/MLB46215784',
        sourceId: 'MLB46215784',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_862161-MLA79513192694_102024-F.webp'],
        seller: 'Apple Distribuidor Autorizado',
        rating: 4.9,
        reviewCount: 3120,
    },
    {
        title: 'Apple iPhone 15 (128 GB) - Azul',
        price: 4498,
        category: 'Eletrônicos',
        description: 'iPhone 15 com Dynamic Island e tela Super Retina XDR de 6,1". Câmera principal de 48MP com zoom óptico 2x. Construção com alumínio com infusão de cores e vidro. Chip A16 Bionic ultrarrápido. USB-C universal. Longo tempo de bateria.',
        sourceUrl: 'https://www.mercadolivre.com.br/apple-iphone-15-128-gb-azul-distribuidor-autorizado/p/MLB1027172667',
        sourceId: 'MLB1027172667',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_609284-MLU72685093791_112023-F.webp'],
        seller: 'Apple Distribuidor Autorizado',
        rating: 4.8,
        reviewCount: 5231,
    },
    {
        title: 'Apple iPhone 16 (128 GB) - Preto',
        price: 5098,
        originalPrice: 5499,
        category: 'Eletrônicos',
        description: 'iPhone 16 totalmente novo com chip A18. Apple Intelligence embarcada para experiências inéditas. Controle de Câmera para fotos e vídeos profissionais. Botão de Ação personalizável. Tela Super Retina XDR de 6,1" com promoção. Câmera Fusion de 48MP.',
        sourceUrl: 'https://www.mercadolivre.com.br/apple-iphone-16-128-gb-preto-distribuidor-autorizado/p/MLB1040287808',
        sourceId: 'MLB1040287808',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_716814-MLA80424816367_112024-F.webp'],
        seller: 'Apple Distribuidor Autorizado',
        rating: 4.9,
        reviewCount: 1890,
    },
    {
        title: 'iPhone 17 Pro 512GB - Azul-profundo',
        price: 10169,
        category: 'Eletrônicos',
        description: 'O iPhone mais avançado já criado. iPhone 17 Pro com chip A19 Pro fabricado em 3nm de segunda geração. Tela Super Retina XDR Always-on de 6,3" com ProMotion. Sistema de câmera Pro com principal de 48MP, Ultra Wide de 48MP e Telephoto 5x. Corpo em titânio grau 5.',
        sourceUrl: 'https://www.mercadolivre.com.br/iphone-17-pro-512gb-azul-profundo-distribuidor-autorizado/p/MLB1055308802',
        sourceId: 'MLB1055308802',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_907442-MLA81902361205_012025-F.webp'],
        seller: 'Apple Distribuidor Autorizado',
        rating: 5.0,
        reviewCount: 412,
    },
    // ═══════════ MODA ═══════════
    {
        title: 'Tênis Nike Revolution 8 Masculino',
        price: 319.99,
        originalPrice: 399.99,
        category: 'Moda',
        description: 'Tênis Nike Revolution 8 para corrida e treino. Parte superior em malha respirável com sobreposições de camurça sintética. Entressola Nike Cushlon ST proporciona amortecimento macio. Solado emborrachado com padrão waffle para tração multidirecional.',
        sourceUrl: 'https://produto.mercadolivre.com.br/MLB-5420759822',
        sourceId: 'MLB5420759822',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_674803-MLU76321506401_052024-F.webp'],
        seller: 'Nike Store Oficial',
        rating: 4.6,
        reviewCount: 892,
    },
    {
        title: 'Tênis Nike Downshifter 13 Feminino',
        price: 309.99,
        originalPrice: 379.99,
        category: 'Moda',
        description: 'Nike Downshifter 13 com look moderno e performance de ponta. Malha engineered para ventilação otimizada. Espuma Nike Road Runner suave e responsiva. Borracha expandida no calcanhar para maior durabilidade.',
        sourceUrl: 'https://produto.mercadolivre.com.br/MLB-3629145917',
        sourceId: 'MLB3629145917',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_820041-MLU75582305116_042024-F.webp'],
        seller: 'Nike Store Oficial',
        rating: 4.5,
        reviewCount: 621,
    },
    {
        title: 'Tênis Nike Downshifter 13 Masculino',
        price: 309.99,
        category: 'Moda',
        description: 'O Downshifter 13 é o companheiro ideal para seus treinos. Com mesh na parte superior para ventilação e conforto, e solado de borracha para tração em superfícies variadas.',
        sourceUrl: 'https://produto.mercadolivre.com.br/MLB-3629435095',
        sourceId: 'MLB3629435095',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_870211-MLU75582346018_042024-F.webp'],
        seller: 'Nike Store Oficial',
        rating: 4.4,
        reviewCount: 543,
    },
    {
        title: 'Tênis Nike Run Defy Masculino',
        price: 279.99,
        originalPrice: 349.99,
        category: 'Moda',
        description: 'Projetado para desafiar todos os limites. O Nike Run Defy combina malha leve com suporte estratégico nas laterais. Entressola de espuma para amortecimento suave.',
        sourceUrl: 'https://produto.mercadolivre.com.br/MLB-5345896520',
        sourceId: 'MLB5345896520',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_945617-MLU76001205404_042024-F.webp'],
        seller: 'Nike Store Oficial',
        rating: 4.3,
        reviewCount: 315,
    },
    {
        title: 'Tênis Nike Run Defy Feminino',
        price: 279.99,
        category: 'Moda',
        description: 'O Run Defy feminino une estilo e conforto. Parte superior flexível com ajuste adaptável. Entressola macia absorve impactos para corridas ou caminhadas longas.',
        sourceUrl: 'https://produto.mercadolivre.com.br/MLB-4027798307',
        sourceId: 'MLB4027798307',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_785523-MLU76321604808_052024-F.webp'],
        seller: 'Nike Store Oficial',
        rating: 4.5,
        reviewCount: 278,
    },
    // ═══════════ LIVROS ═══════════
    {
        title: 'Livro A Cama na Varanda - Regina Navarro Lins',
        price: 70.50,
        category: 'Livros',
        description: 'De forma envolvente e com humor, Regina Navarro Lins discute as relações amorosas no mundo contemporâneo. Uma reflexão profunda sobre como os modelos relacionais mudaram ao longo do tempo.',
        sourceUrl: 'https://www.mercadolivre.com.br/livro-a-cama-na-varanda-regina-navarro-lins/p/MLB19440300',
        sourceId: 'MLB19440300',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_665451-MLU71785024395_092023-F.webp'],
        seller: 'Livraria Best Seller',
        rating: 4.7,
        reviewCount: 1243,
    },
    {
        title: 'Livro A Cura Quântica - Deepak Chopra',
        price: 46.92,
        category: 'Livros',
        description: 'Deepak Chopra apresenta evidências de curas impossíveis de pacientes com casos terminais e demonstra que a consciência humana pode prevenir e curar doenças.',
        sourceUrl: 'https://www.mercadolivre.com.br/livro-a-cura-quntica-deepak-chopra/p/MLB19446363',
        sourceId: 'MLB19446363',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_839201-MLU71869127014_092023-F.webp'],
        seller: 'Livraria Saraiva',
        rating: 4.6,
        reviewCount: 890,
    },
    {
        title: 'Em Busca de Mim - Viola Davis',
        price: 28.56,
        originalPrice: 49.90,
        category: 'Livros',
        description: 'A autobiografia da aclamada atriz Viola Davis. Uma história de superação da pobreza extrema, abuso e discriminação. Da infância em Rhode Island até os palcos da Broadway e o Oscar.',
        sourceUrl: 'https://www.mercadolivre.com.br/em-busca-de-mim-viola-davis-editora-best-seller-ltda/p/MLB19271501',
        sourceId: 'MLB19271501',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_756893-MLU71641039178_092023-F.webp'],
        seller: 'Livraria Best Seller',
        rating: 4.9,
        reviewCount: 3421,
    },
    {
        title: 'Livro A Quinta Disciplina - Peter M. Senge',
        price: 67.64,
        category: 'Livros',
        description: 'O clássico de Peter Senge sobre organizações que aprendem. Apresenta as cinco disciplinas essenciais para criar empresas inovadoras e adaptáveis.',
        sourceUrl: 'https://www.mercadolivre.com.br/livro-a-quinta-disciplina-peter-m-senge/p/MLB19304347',
        sourceId: 'MLB19304347',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_803213-MLU71786507836_092023-F.webp'],
        seller: 'Livraria Best Seller',
        rating: 4.8,
        reviewCount: 1567,
    },
    {
        title: 'Livro A Coragem Para Liderar - Brené Brown',
        price: 35.55,
        originalPrice: 54.90,
        category: 'Livros',
        description: 'Brené Brown mostra como líderes corajosos cultivam equipes mais fortes. Baseado em duas décadas de pesquisa sobre vulnerabilidade, coragem e empatia.',
        sourceUrl: 'https://www.mercadolivre.com.br/livro-a-coragem-para-liderar/p/MLB19304581',
        sourceId: 'MLB19304581',
        images: ['https://http2.mlstatic.com/D_NQ_NP_2X_909218-MLU71786507984_092023-F.webp'],
        seller: 'Livraria Best Seller',
        rating: 4.8,
        reviewCount: 2109,
    },
]

async function seed() {
    console.log('🌱 Starting browser-scraped seed...')
    console.log(`📦 ${SEED_PRODUCTS.length} products to insert\n`)

    // 1. Ensure marketplace exists
    let [marketplace] = await db.select().from(marketplaces).where(eq(marketplaces.slug, 'mercadolivre'))
    if (!marketplace) {
        ;[marketplace] = await db.insert(marketplaces).values({
            name: 'Mercado Livre',
            displayName: 'Mercado Livre',
            slug: 'mercadolivre',
            logoUrl: 'https://http2.mlstatic.com/frontend-assets/ml-web-navigation/ui-navigation/6.6.92/mercadolibre/logo_large_25years@2x.png',
            isActive: true,
        }).returning()
        console.log('✅ Marketplace created')
    }

    // 2. Ensure categories exist
    const categoryNames = [...new Set(SEED_PRODUCTS.map(p => p.category))]
    const categoryMap = new Map<string, string>()

    for (const name of categoryNames) {
        let [cat] = await db.select().from(categories).where(eq(categories.slug, slugify(name)))
        if (!cat) {
            ;[cat] = await db.insert(categories).values({
                name,
                slug: slugify(name),
                description: `Produtos da categoria ${name}`,
                isActive: true,
            }).returning()
        }
        categoryMap.set(name, cat!.id)
    }
    console.log(`✅ ${categoryMap.size} categories ready`)

    // 3. Insert products
    let inserted = 0
    for (const p of SEED_PRODUCTS) {
        const slug = slugify(p.title)
        const categoryId = categoryMap.get(p.category)!
        const discountPercent = p.originalPrice
            ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
            : null

        // Skip if product already exists
        const [existing] = await db.select().from(products).where(eq(products.sourceProductId, p.sourceId))
        if (existing) {
            console.log(`⏭️  Skipping (exists): ${p.title.substring(0, 40)}...`)
            continue
        }

        const [product] = await db.insert(products).values({
            title: p.title,
            slug,
            source: 'mercadolivre' as const,
            sourceProductId: p.sourceId,
            shortDescription: p.description.substring(0, 250),
            longDescription: p.description,
            currentPrice: String(p.price),
            originalPrice: p.originalPrice ? String(p.originalPrice) : null,
            discountPercent,
            currency: 'BRL',
            sourceUrl: p.sourceUrl,
            thumbnailUrl: p.images[0],
            rating: p.rating ? String(p.rating) : null,
            reviewCount: p.reviewCount ?? 0,
            categoryId,
            marketplaceId: marketplace!.id,
            isAvailable: true,
            status: 'active' as const,
            isFeatured: p.price > 3000,
        }).returning()

        // Insert images
        if (p.images.length > 0 && product) {
            await db.insert(productImages).values(
                p.images.map((url, i) => ({
                    productId: product.id,
                    url,
                    altText: p.title,
                    position: i,
                }))
            )
        }

        inserted++
        console.log(`✅ [${inserted}/${SEED_PRODUCTS.length}] ${p.title.substring(0, 50)}...`)
    }

    console.log(`\n🎉 Seed complete! ${inserted} products inserted.`)
}

seed().catch(console.error)
