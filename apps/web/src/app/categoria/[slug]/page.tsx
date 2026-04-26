// ─────────────────────────────────────────────────────────
// Category Page — /categoria/[slug]
// ─────────────────────────────────────────────────────────

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createDb } from '@vitrio/db'
import { categories } from '@vitrio/db'
import { eq } from 'drizzle-orm'
import { CatalogService } from '@vitrio/core'
import { buildCategoryMeta } from '@vitrio/seo'
import { Header } from '../../../components/header'
import { Footer } from '../../../components/footer'
import { ProductCard } from '../../../components/product-card'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { SortSelect } from './sort-select'

const db = createDb(process.env.DATABASE_URL!)

interface CategoryPageProps {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ [key: string]: string | undefined }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { slug } = await params
    const category = await db.query.categories.findFirst({ where: eq(categories.slug, slug) })
    if (!category) return { title: 'Categoria não encontrada | Achadou' }
    const meta = buildCategoryMeta(category)
    return { title: meta.title, description: meta.description }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params
    const query = await searchParams
    const category = await db.query.categories.findFirst({ where: eq(categories.slug, slug) })
    if (!category) notFound()

    const catalog = new CatalogService(db)
    const page = Number(query.page) || 1
    const sort = (query.sort as 'relevance' | 'price_asc' | 'price_desc' | 'discount' | 'newest') || 'relevance'

    const result = await catalog.listProducts({ categorySlug: slug, page, pageSize: 24, sort })

    return (
        <>
            <Header />

            <main className="min-h-screen">
                <div className="container-main py-8 sm:py-12">
                    {/* Back */}
                    <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-text-muted hover:text-accent transition-colors mb-8 group">
                        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Voltar
                    </Link>

                    {/* Title */}
                    <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="section-tag">Categoria</p>
                            <h1 className="section-title text-4xl sm:text-5xl">{category.name}</h1>
                            {category.description && (
                                <p className="mt-3 text-[14px] text-text-muted leading-relaxed max-w-lg">{category.description}</p>
                            )}
                            <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-text-dim uppercase tracking-[0.1em]">
                                {result.total} produtos
                            </p>
                        </div>

                        <SortSelect defaultSort={sort} />
                    </div>

                    {/* Grid */}
                    {result.items.length === 0 ? (
                        <div className="surface p-16 text-center">
                            <p className="section-title text-xl mb-2">Nenhum produto</p>
                            <p className="text-sm text-text-muted">Tente outra categoria ou volte depois.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                            {result.items.map((product, i) => (
                                <ProductCard
                                    key={product.id}
                                    id={product.id}
                                    slug={product.slug}
                                    title={product.title}
                                    thumbnailUrl={product.thumbnailUrl}
                                    currentPrice={product.currentPrice}
                                    originalPrice={product.originalPrice}
                                    discountPercent={product.discountPercent}
                                    rating={null}
                                    source={product.source ?? 'ml'}
                                    marketplaceName={product.marketplaceName}
                                    index={i}
                                />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {result.totalPages > 1 && (
                        <div className="mt-12 flex justify-center gap-2">
                            {Array.from({ length: Math.min(result.totalPages, 10) }, (_, i) => (
                                <a
                                    key={i + 1}
                                    href={`/categoria/${slug}?page=${i + 1}&sort=${sort}`}
                                    className={`h-10 w-10 rounded-full text-sm font-semibold flex items-center justify-center transition-all ${i + 1 === result.page
                                        ? 'bg-accent text-black'
                                        : 'border border-border text-text-muted hover:border-accent hover:text-accent'
                                        }`}
                                >
                                    {i + 1}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </>
    )
}
