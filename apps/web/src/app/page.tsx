import Link from 'next/link'
import { Header } from '../components/header'
import { Footer } from '../components/footer'
import { ProductCard } from '../components/product-card'
import { FloatingParticles } from '../components/floating-particles'
import { PromoCarousel } from '../components/promo-carousel'
import { CategoryPills } from '../components/category-pills'
import { FlashDeals } from '../components/flash-deals'
import {
    ArrowRight, ShieldCheck, RefreshCw, Store, Package
} from 'lucide-react'
import { EmptyState } from '../components/empty-state'
import { createDb } from '@vitrio/db'
import { products, categories } from '@vitrio/db/schema'
import { env } from 'process'
import { validateServerEnv } from '@vitrio/config'
import { desc, eq, sql } from 'drizzle-orm'
import { CatalogService } from '@vitrio/core'

const CATEGORIES = [
    { name: 'Eletrônicos', slug: 'eletronicos', gradient: 'from-blue-600/30 to-cyan-600/10' },
    { name: 'Casa & Deco', slug: 'casa-deco', gradient: 'from-emerald-600/30 to-teal-600/10' },
    { name: 'Moda', slug: 'moda', gradient: 'from-violet-600/30 to-purple-600/10' },
    { name: 'Esportes', slug: 'esportes', gradient: 'from-orange-600/30 to-amber-600/10' },
    { name: 'Beleza', slug: 'beleza', gradient: 'from-pink-600/30 to-rose-600/10' },
    { name: 'Livros', slug: 'livros', gradient: 'from-yellow-600/30 to-amber-600/10' },
]

interface HomePageProps {
    searchParams: Promise<{ [key: string]: string | undefined }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
    const serverEnv = validateServerEnv(env as Record<string, string>)
    const db = createDb(serverEnv.DATABASE_URL)
    const query = await searchParams
    const currentCategory = query.category
    const page = parseInt(query.page || '1', 10)

    const catalog = new CatalogService(db)

    const [result, globalTotalResult, featuredQueryResult] = await Promise.all([
        catalog.listProducts({
            categorySlug: currentCategory,
            page,
            pageSize: 48,
            sort: 'newest'
        }),
        db.select({ count: sql<number>`count(*)::int` }).from(products).where(eq(products.status, 'active')),
        db.select().from(products).where(eq(products.status, 'active')).orderBy(desc(products.discountPercent)).limit(1)
    ])

    const dbProducts = result.items
    const globalTotal = globalTotalResult[0]?.count || 0
    const featuredProduct = featuredQueryResult[0] || null
    const formattedTotal = globalTotal.toLocaleString('pt-BR')

    return (
        <>
            <Header />

            <main>
                {/* ═══════════════════════════════════════════
                    GIANT RETAILER PATTERNS: HERO & CATEGORIES
                    ═══════════════════════════════════════════ */}
                <PromoCarousel featuredProduct={featuredProduct} />
                <CategoryPills />

                {/* ═══════════════════════════════════════════
                    GIANT RETAILER PATTERNS: FLASH DEALS
                    ═══════════════════════════════════════════ */}
                <FlashDeals products={dbProducts.slice(0, 8)} />

                <></>

                {/* ═══════════════════════════════════════════
                    PRODUCTS — Image-dominant Grid
                    ═══════════════════════════════════════════ */}
                <section id="destaques" className="pb-20 sm:pb-28 reveal">
                    <div className="container-main">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
                            <div>
                                <p className="section-tag">Curadoria do Dia</p>
                                <h2 className="section-title text-3xl sm:text-4xl">
                                    Achadinhos selecionados
                                </h2>
                            </div>
                            <div className="flex gap-2 overflow-x-auto hide-scrollbar">
                                <Link
                                    href="/"
                                    className={`text-[10px] px-5 py-2 whitespace-nowrap ${!currentCategory ? 'btn-gold' : 'btn-ghost'}`}
                                >
                                    Todos
                                </Link>
                                {CATEGORIES.map((c) => (
                                    <Link
                                        key={c.name}
                                        href={`/?category=${c.slug}#destaques`}
                                        className={`text-[10px] px-4 py-2 whitespace-nowrap ${currentCategory === c.slug ? 'btn-gold' : 'btn-ghost'}`}
                                    >
                                        {c.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Grid */}
                        {dbProducts.length === 0 ? (
                            <EmptyState
                                title="Nenhum produto encontrado"
                                description="Não há produtos nesta categoria no momento. Nossos robôs estão trabalhando para trazer mais ofertas."
                                actionHref="/"
                                actionLabel="Voltar ao início"
                            />
                        ) : (
                            <>
                                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                                    {dbProducts.map((p, i) => (
                                        <ProductCard
                                            key={p.id}
                                            id={p.id}
                                            slug={p.slug}
                                            title={p.title}
                                            thumbnailUrl={p.thumbnailUrl}
                                            currentPrice={p.currentPrice}
                                            originalPrice={p.originalPrice}
                                            discountPercent={p.discountPercent}
                                            rating={p.rating}
                                            source={p.source}
                                            marketplaceName={p.marketplaceName}
                                            index={i}
                                        />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {result.totalPages > 1 && (
                                    <div className="flex items-center justify-center mt-12 gap-2">
                                        {page > 1 && (
                                            <Link
                                                href={`/?page=${page - 1}${currentCategory ? `&category=${currentCategory}` : ''}#destaques`}
                                                className="btn-ghost px-4"
                                            >
                                                Anterior
                                            </Link>
                                        )}
                                        <div className="px-4 text-[13px] font-semibold text-text-muted">
                                            Página {page} de {result.totalPages}
                                        </div>
                                        {page < result.totalPages && (
                                            <Link
                                                href={`/?page=${page + 1}${currentCategory ? `&category=${currentCategory}` : ''}#destaques`}
                                                className="btn-ghost px-4"
                                            >
                                                Próxima
                                            </Link>
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </section>

                {/* ═══════════════════════════════════════════
                    HOW IT WORKS — 3 Step Cards
                    ═══════════════════════════════════════════ */}
                <section id="como-funciona" className="py-20 sm:py-28 border-t border-border">
                    <div className="container-main">
                        <div className="text-center mb-14">
                            <p className="section-tag">Como Funciona</p>
                            <h2 className="section-title text-3xl sm:text-5xl">
                                Do zero ao <span className="text-gradient-gold">seu achado</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                {
                                    num: '01',
                                    title: 'Monitoramento',
                                    desc: 'Robôs varrem Mercado Livre, Amazon, Shopee e mais. Preços, reputação e estoque em tempo real.',
                                },
                                {
                                    num: '02',
                                    title: 'Filtragem',
                                    desc: 'Algoritmos de curadoria separam o ruído. Só o que vale a pena chega até você.',
                                },
                                {
                                    num: '03',
                                    title: 'Compra Direta',
                                    desc: 'Clique e compre direto na loja original. Sem intermediários, com total garantia.',
                                },
                            ].map((step, i) => (
                                <div key={step.num} className={`step-card anim-up delay-${i + 1}`}>
                                    <span className="step-card__number">{step.num}</span>
                                    <div className="relative z-10">
                                        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-text-white mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="text-[14px] text-text-muted leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}
