// ─────────────────────────────────────────────────────────
// Product Page — /produto/[slug]
// ─────────────────────────────────────────────────────────

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createDb } from '@vitrio/db'
import { CatalogService } from '@vitrio/core'
import { buildProductMeta, buildProductJsonLd, buildBreadcrumbs, buildBreadcrumbJsonLd } from '@vitrio/seo'
import { Header } from '../../../components/header'
import { Footer } from '../../../components/footer'
import { ImageGallery } from '../../../components/image-gallery'
import { ExpandableText } from '../../../components/expandable-text'
import { ArrowUpRight, ChevronLeft, ChevronRight, ShieldCheck, Star, Store } from 'lucide-react'

const db = createDb(process.env.DATABASE_URL!)

interface ProductPageProps {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { slug } = await params
    const catalog = new CatalogService(db)
    const product = await catalog.getProductBySlug(slug)
    if (!product) return { title: 'Produto não encontrado | Achadou' }
    const meta = buildProductMeta(product)
    return {
        title: meta.title,
        description: meta.description,
        openGraph: { title: meta.title, description: meta.description, images: product.thumbnailUrl ? [product.thumbnailUrl] : [], type: 'website' },
    }
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params
    const catalog = new CatalogService(db)
    const product = await catalog.getProductBySlug(slug)
    if (!product) notFound()

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
    const breadcrumbItems = buildBreadcrumbs(
        [
            ...(product.categorySlug ? [{ label: product.categoryName ?? '', slug: `categoria/${product.categorySlug}` }] : []),
            { label: product.title, slug: `produto/${product.slug}` },
        ],
        siteUrl,
    )
    const discount = product.discountPercent ?? 0

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildProductJsonLd({ ...product, brandName: product.brandName })) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)) }} />

            <Header />

            <main className="min-h-screen">
                <div className="container-main py-8 sm:py-12">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 text-[12px] text-text-muted mb-8 overflow-x-auto hide-scrollbar whitespace-nowrap">
                        <Link href="/" className="hover:text-accent transition-colors flex items-center gap-1 font-semibold">
                            <ChevronLeft className="w-4 h-4" /> Voltar
                        </Link>
                        <ChevronRight className="w-3 h-3 opacity-40" />
                        {product.categoryName && (
                            <>
                                <span className="text-text-dim">{product.categoryName}</span>
                                <ChevronRight className="w-3 h-3 opacity-40" />
                            </>
                        )}
                        <span className="text-text-primary font-medium truncate max-w-[200px] sm:max-w-md">{product.title}</span>
                    </nav>

                    <div className="grid grid-cols-1 gap-8 lg:gap-16 lg:grid-cols-12 items-start mt-2">
                        {/* Left Column: Image Gallery + Description */}
                        <div className="lg:col-span-7 anim-up flex flex-col gap-10 sm:gap-16">
                            <ImageGallery
                                images={product.images}
                                thumbnailUrl={product.thumbnailUrl}
                                title={product.title}
                                source={product.source}
                            />

                            {/* Description & Attributes - MOVED HERE */}
                            <div className="space-y-8 lg:space-y-12 pb-8">
                                <div>
                                    <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-text-white mb-6">Sobre o Produto</h2>
                                    <ExpandableText content={product.longDescription || product.shortDescription || 'Selecionado pela nossa curadoria com base em preço, avaliações e reputação do vendedor. Compre com confiança.'} />
                                </div>

                                {/* Attributes */}
                                {product.attributes.length > 0 && (
                                    <div>
                                        <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-text-white mb-6">Especificações Técnicas</h2>
                                        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-0 border-t border-border">
                                            {product.attributes.map((attr) => (
                                                <div key={attr.key} className="flex flex-col sm:flex-row sm:justify-between py-4 border-b border-border text-[13px] gap-1 sm:gap-4">
                                                    <dt className="text-text-muted">{attr.key}</dt>
                                                    <dd className="font-[family-name:var(--font-mono)] text-text-primary sm:text-right font-medium max-w-full sm:max-w-[65%]">{attr.value}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Pricing & Buy (Sticky) */}
                        <div className="lg:col-span-5 lg:sticky lg:top-24 anim-up delay-2 bg-bg-main">
                            {/* Brand / Marketplace */}
                            <div className="flex items-center gap-2 mb-3">
                                {product.brandName && (
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">{product.brandName}</span>
                                )}
                                {product.marketplaceName && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[var(--radius-pill)] bg-bg-card border border-border text-[10px] font-semibold text-text-dim uppercase tracking-[0.08em]">
                                        <Store className="h-3 w-3" />
                                        {product.marketplaceName}
                                    </span>
                                )}
                            </div>

                            <h1 className="section-title text-2xl sm:text-3xl lg:text-4xl mb-5">
                                {product.title}
                            </h1>

                            {/* Rating */}
                            {product.rating && product.reviewCount > 0 && (
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="flex gap-0.5">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <Star
                                                key={i}
                                                className={`h-4 w-4 ${i <= Math.floor(product.rating!) ? 'fill-accent text-accent' : 'text-text-dim'}`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-[13px] font-semibold text-text-secondary">{product.rating}</span>
                                    <span className="text-[12px] text-text-dim">({product.reviewCount})</span>
                                </div>
                            )}

                            {/* Price Card */}
                            <div className="surface p-6 mb-6">
                                {product.originalPrice && discount > 0 && (
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="price-old">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
                                        <span className="px-3 py-1 rounded-[var(--radius-pill)] bg-green/10 text-green text-[11px] font-bold border border-green/20">
                                            -{discount}% OFF
                                        </span>
                                    </div>
                                )}
                                <p className="price-current text-4xl sm:text-5xl">
                                    <span className="text-sm font-[family-name:var(--font-mono)] text-text-muted mr-1">R$</span>
                                    {Number(product.currentPrice).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </p>
                                <div className="flex items-center gap-2 mt-3">
                                    <span className={`w-2 h-2 rounded-full ${product.isAvailable ? 'bg-green' : 'bg-red'}`} />
                                    <span className="text-[11px] font-semibold text-text-dim uppercase tracking-wider">
                                        {product.isAvailable ? 'Em Estoque' : 'Esgotado'}
                                    </span>
                                </div>
                            </div>

                            {/* CTA */}
                            <a
                                href={`/go/${product.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-gold w-full py-5 text-[15px] sm:text-[16px] group"
                            >
                                Ver na {product.marketplaceName ?? 'Loja'}
                                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>

                            {/* Trust */}
                            <div className="flex items-center justify-center gap-6 mt-4 py-3">
                                <span className="flex items-center gap-1.5 text-[10px] text-text-dim font-semibold uppercase tracking-wider">
                                    <ShieldCheck className="h-3.5 w-3.5 text-green" /> Verificado
                                </span>
                                <span className="flex items-center gap-1.5 text-[10px] text-text-dim font-semibold uppercase tracking-wider">
                                    <Star className="h-3.5 w-3.5 text-accent fill-accent" /> Curadoria
                                </span>
                            </div>

                            {product.sellerName && (
                                <div className="flex items-center justify-between py-4 mt-6 border-t border-border">
                                    <span className="text-[11px] font-semibold text-text-dim uppercase tracking-wider">Vendedor</span>
                                    <span className="text-[13px] font-medium text-text-primary">{product.sellerName}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    )
}
