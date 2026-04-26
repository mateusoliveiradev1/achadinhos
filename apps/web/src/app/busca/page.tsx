import type { Metadata } from 'next'
import { createDb } from '@vitrio/db'
import { CatalogService } from '@vitrio/core'
import { Header } from '../../components/header'
import { Footer } from '../../components/footer'
import { ProductCard } from '../../components/product-card'
import { SortSelect } from '../categoria/[slug]/sort-select'
import { Search } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Resultados da Busca | Achadou',
    description: 'Encontre os melhores produtos.',
}

const db = createDb(process.env.DATABASE_URL!)

export default async function BuscaPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
    const query = await searchParams
    const q = query.q || ''
    const page = Number(query.page) || 1
    const sort = (query.sort as 'relevance' | 'price_asc' | 'price_desc' | 'discount' | 'newest') || 'relevance'

    const catalog = new CatalogService(db)
    const result = await catalog.listProducts({ search: q, page, pageSize: 24, sort })

    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="container-main py-8 sm:py-12">
                    {/* Title */}
                    <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="section-tag">Busca</p>
                            <h1 className="section-title text-4xl sm:text-5xl">
                                Resultados para <span className="text-accent">&quot;{q}&quot;</span>
                            </h1>
                            <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-text-dim uppercase tracking-[0.1em]">
                                {result.total} produtos
                            </p>
                        </div>

                        <SortSelect defaultSort={sort} />
                    </div>

                    {/* Grid */}
                    {result.items.length === 0 ? (
                        <div className="surface p-16 text-center">
                            <div className="w-16 h-16 rounded-full bg-bg-elevated flex items-center justify-center mx-auto mb-6">
                                <Search className="w-8 h-8 text-text-muted" />
                            </div>
                            <h2 className="text-2xl font-bold text-text-primary mb-2">
                                Nenhum produto encontrado
                            </h2>
                            <p className="text-text-muted max-w-md mx-auto">
                                Não encontramos nenhum produto que corresponda à sua busca. Tente usar termos mais genéricos ou verifique a ortografia.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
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
                                        rating={product.rating}
                                        source={product.source}
                                        marketplaceName={product.marketplaceName}
                                        index={i}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </main>
            <Footer />
        </>
    )
}
