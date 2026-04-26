'use client'

import Link from 'next/link'
import { ArrowUpRight, Package, Star, Flame, ArrowDownCircle, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'

export interface ProductCardProps {
    id: string
    slug: string
    title: string
    thumbnailUrl: string | null
    currentPrice: number | string
    originalPrice?: number | string | null
    discountPercent?: number | null
    rating?: number | string | null
    source: string
    marketplaceName?: string | null
    index?: number
}

function generateDynamicBadge(discount: number, price: number, index: number) {
    if (price > 1500 && discount >= 20) {
        return { text: 'Achado Premium', icon: Sparkles, color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20' }
    }
    if (discount >= 45) {
        return { text: 'Maior Queda', icon: ArrowDownCircle, color: 'text-green-500', bg: 'bg-green-500/10 border-green-500/20' }
    }
    if (index < 3 && discount > 10) {
        return { text: 'Em Alta', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10 border-orange-500/20' }
    }
    return null
}

export function ProductCard({
    slug,
    title,
    thumbnailUrl,
    currentPrice,
    originalPrice,
    discountPercent,
    rating,
    source,
    marketplaceName,
    index = 0,
}: ProductCardProps) {
    const price = Number(currentPrice)
    const discount = discountPercent ?? 0
    const badge = generateDynamicBadge(discount, price, index)

    const cardRef = useRef<HTMLDivElement>(null)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isHovered, setIsHovered] = useState(false)

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        })
    }

    return (
        <article
            className={`product-card anim-up delay-${(index % 8) + 1} overflow-hidden`}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Spotlight Glare */}
            {isHovered && (
                <div
                    className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(245, 158, 11, 0.15), transparent 40%)`
                    }}
                />
            )}

            {/* Full card link */}
            <Link href={`/produto/${slug}`} className="absolute inset-0 z-10" aria-label={`Ver ${title}`} />

            {/* Dynamic Badge (Top Left Corner below image padding) */}
            {badge && (
                <div className={`absolute top-3 left-3 z-20 flex items-center gap-1 px-2 py-1 rounded-full border ${badge.bg} backdrop-blur-md`}>
                    <badge.icon className={`w-3 h-3 ${badge.color}`} />
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${badge.color}`}>
                        {badge.text}
                    </span>
                </div>
            )}

            {/* Image */}
            <div className="product-card__image">
                {discount >= 10 && (
                    <span className="product-card__badge">-{discount}%</span>
                )}
                <span className="product-card__source">
                    {source.substring(0, 2).toUpperCase()}
                </span>

                {thumbnailUrl ? (
                    <img src={thumbnailUrl.replace(/\-[A-Z]\.jpg$/, '-F.jpg')} alt={title} loading="lazy" className="relative z-10 mix-blend-multiply" />
                ) : (
                    <Package className="h-12 w-12 text-text-dim relative z-10" strokeWidth={1} />
                )}
            </div>

            {/* Body */}
            <div className="product-card__body relative z-10">
                {/* Marketplace tag */}
                {marketplaceName && (
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-text-dim mb-1.5 focus-within:text-accent transition-colors">
                        {marketplaceName}
                    </p>
                )}

                {/* Title */}
                <h3 className="text-[14px] font-semibold leading-snug text-text-primary line-clamp-2 mb-3 min-h-[40px] group-hover:text-white transition-colors">
                    {title}
                </h3>

                {/* Rating */}
                {rating && (
                    <div className="flex items-center gap-1 mb-2">
                        <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                        <span className="text-[12px] font-semibold text-text-secondary">{rating}</span>
                    </div>
                )}

                {/* Price */}
                <div className="flex items-end justify-between">
                    <div>
                        {originalPrice && discount > 0 && (
                            <p className="price-old mb-0.5">
                                R$ {Number(originalPrice).toFixed(2).replace('.', ',')}
                            </p>
                        )}
                        <p className="price-current text-xl group-hover:text-accent transition-colors">
                            <span className="text-xs font-[family-name:var(--font-mono)] text-text-muted mr-1">R$</span>
                            {price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                    </div>

                    {/* Quick action button */}
                    <a
                        href={`/go/${slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-20 h-9 w-9 rounded-full bg-accent/10 border border-accent/20
                                   flex items-center justify-center text-accent
                                   hover:bg-accent hover:text-black hover:border-accent hover:scale-110
                                   transition-all duration-300 shrink-0"
                    >
                        <ArrowUpRight className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </article>
    )
}
