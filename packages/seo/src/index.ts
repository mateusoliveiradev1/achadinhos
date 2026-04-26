import { APP_NAME, APP_DESCRIPTION } from '@vitrio/config'

// ─────────────────────────────────────────────────────────
// Metadata Builders
// ─────────────────────────────────────────────────────────

export interface PageMeta {
    title: string
    description: string
    canonical?: string
    ogImage?: string
    noIndex?: boolean
}

export function buildProductMeta(product: {
    title: string
    shortDescription?: string | null
    currentPrice: number
    thumbnailUrl?: string | null
    slug: string
}): PageMeta {
    return {
        title: `${product.title} | ${APP_NAME}`,
        description:
            product.shortDescription ??
            `Encontre ${product.title} com o melhor preço. Curadoria ${APP_NAME}.`,
        ogImage: product.thumbnailUrl ?? undefined,
        canonical: `/produto/${product.slug}`,
    }
}

export function buildCategoryMeta(category: {
    name: string
    description?: string | null
    slug: string
}): PageMeta {
    return {
        title: `${category.name} – Melhores Ofertas | ${APP_NAME}`,
        description:
            category.description ??
            `Explore as melhores ofertas de ${category.name} com curadoria ${APP_NAME}.`,
        canonical: `/categoria/${category.slug}`,
    }
}

export function buildBrandMeta(brand: { name: string; slug: string }): PageMeta {
    return {
        title: `${brand.name} – Produtos com Curadoria | ${APP_NAME}`,
        description: `Descubra os melhores produtos ${brand.name} selecionados pela equipe ${APP_NAME}.`,
        canonical: `/marca/${brand.slug}`,
    }
}

export function buildHomeMeta(): PageMeta {
    return {
        title: `${APP_NAME} – ${APP_DESCRIPTION}`,
        description: `${APP_NAME}: curadoria inteligente de produtos e ofertas dos maiores marketplaces do Brasil. Descubra as melhores oportunidades de compra.`,
        canonical: '/',
    }
}

// ─────────────────────────────────────────────────────────
// Structured Data (Schema.org)
// ─────────────────────────────────────────────────────────

export function buildProductJsonLd(product: {
    title: string
    shortDescription?: string | null
    currentPrice: number
    originalPrice?: number | null
    currency: string
    isAvailable: boolean
    thumbnailUrl?: string | null
    rating?: number | null
    reviewCount: number
    brandName?: string | null
    slug: string
    sourceUrl: string
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        description: product.shortDescription ?? product.title,
        image: product.thumbnailUrl,
        brand: product.brandName ? { '@type': 'Brand', name: product.brandName } : undefined,
        offers: {
            '@type': 'Offer',
            price: product.currentPrice,
            priceCurrency: product.currency,
            availability: product.isAvailable
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            url: product.sourceUrl,
        },
        aggregateRating:
            product.rating && product.reviewCount > 0
                ? {
                    '@type': 'AggregateRating',
                    ratingValue: product.rating,
                    reviewCount: product.reviewCount,
                }
                : undefined,
    }
}

// ─────────────────────────────────────────────────────────
// Breadcrumbs
// ─────────────────────────────────────────────────────────

export interface BreadcrumbItem {
    label: string
    href: string
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.label,
            item: item.href,
        })),
    }
}

export function buildBreadcrumbs(
    path: { label: string; slug: string }[],
    siteUrl: string,
): BreadcrumbItem[] {
    return [
        { label: 'Início', href: siteUrl },
        ...path.map((p) => ({ label: p.label, href: `${siteUrl}/${p.slug}` })),
    ]
}
