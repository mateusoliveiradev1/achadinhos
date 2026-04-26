'use client'

import Link from 'next/link'
import { ArrowRight, Flame } from 'lucide-react'
import Image from 'next/image'
import { formatCurrency } from '@vitrio/shared'
import type { ProductCardProps } from './product-card'

interface PromoCarouselProps {
    featuredProduct: ProductCardProps | null
}

export function PromoCarousel({ featuredProduct }: PromoCarouselProps) {
    if (!featuredProduct || !featuredProduct.thumbnailUrl) return null

    const currentPrice = Number(featuredProduct.currentPrice)
    const originalPrice = featuredProduct.originalPrice ? Number(featuredProduct.originalPrice) : null

    return (
        <section className="relative w-full overflow-hidden container-main pt-6 pb-2">
            {/* The base container is perfectly white to seamlessly absorb the ML JPEG background */}
            <Link href={`/produto/${featuredProduct.slug}`} className="group block relative w-full bg-white rounded-2xl md:rounded-3xl overflow-hidden aspect-[1.8/1] sm:aspect-[2.5/1] lg:aspect-[3.5/1] shadow-lg border border-border/40">

                {/* Product Image Area - Placed directly on the white background. Zero blend modes, 100% color accuracy. */}
                <div className="absolute right-0 top-0 bottom-0 w-[45%] sm:w-[40%] flex flex-col justify-center items-center z-10 p-4 sm:p-8">
                    <div className="relative w-full h-full max-h-[160px] sm:max-h-[260px] lg:max-h-[350px] transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-1">
                        <Image
                            src={featuredProduct.thumbnailUrl.replace(/\-[A-Z]\.jpg$/, '-F.jpg')}
                            alt={featuredProduct.title}
                            fill
                            className="object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.15)]"
                            sizes="(max-width: 768px) 40vw, 40vw"
                            priority
                        />
                    </div>
                </div>

                {/* Left Side - The Premium Brand Gradient. It curves/slants to reveal the right white side seamlessly. */}
                <div className="absolute inset-y-0 left-0 w-[65%] sm:w-[70%] z-20 overflow-hidden">
                    {/* The slanted edge clipping. Removed hover:scale to prevent distortion on hover. */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-500"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }}
                    />

                    {/* Texture overlay on the orange gradient */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />

                    {/* Drop shadow casted BY the orange layer ONTO the white layer */}
                    <div className="absolute inset-y-0 right-[15%] w-10 bg-gradient-to-l from-transparent to-black/10 blur-xl translate-x-full pointer-events-none"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }}
                    />

                    {/* Content Container */}
                    <div className="relative h-full flex flex-col justify-center px-5 sm:px-12 md:px-16 w-full max-w-[90%] lg:max-w-[80%]">
                        <div className="flex items-center gap-2 mb-3 lg:mb-5">
                            <Flame className="w-4 h-4 text-white animate-pulse" />
                            <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider bg-black text-white shadow-xl">
                                MAIOR QUEDA DO DIA
                            </span>
                        </div>

                        <h2 className="font-[family-name:var(--font-display)] text-[1.35rem] sm:text-3xl md:text-4xl lg:text-5xl font-black leading-[1.1] tracking-tight mb-2 sm:mb-4 text-white line-clamp-2 drop-shadow-md">
                            {featuredProduct.title}
                        </h2>

                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-4 sm:mb-6">
                            <span className="text-xl sm:text-2xl lg:text-3xl font-black text-white drop-shadow-md">
                                {formatCurrency(currentPrice)}
                            </span>
                            {originalPrice && originalPrice > currentPrice && (
                                <span className="text-xs sm:text-base text-white/80 line-through font-semibold hidden sm:inline-block">
                                    {formatCurrency(originalPrice)}
                                </span>
                            )}
                            {featuredProduct.discountPercent && featuredProduct.discountPercent > 0 && (
                                <span className="px-2 py-0.5 bg-green-500 text-white text-[10px] sm:text-[11px] font-bold rounded-md">
                                    {featuredProduct.discountPercent}% OFF
                                </span>
                            )}
                        </div>

                        {/* Glassmorphism CTA */}
                        <div className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-full text-sm sm:text-base font-bold w-max transition-all group-hover:bg-white group-hover:text-black">
                            Aproveitar Oferta
                            <ArrowRight className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </Link>
        </section>
    )
}
