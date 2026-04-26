'use client'

import { useEffect, useState } from 'react'
import { Flame, Clock } from 'lucide-react'
import { ProductCard } from './product-card'
import type { ProductCardProps } from './product-card'

interface FlashDealsProps {
    products: ProductCardProps[]
}

export function FlashDeals({ products }: FlashDealsProps) {
    if (!products || products.length === 0) return null

    const [timeLeft, setTimeLeft] = useState<{ h: string; m: string; s: string }>({ h: '00', m: '00', s: '00' })
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        // Set a mocked target time 6 hours from now for the demo
        const target = new Date().getTime() + 6 * 60 * 60 * 1000

        const interval = setInterval(() => {
            const now = new Date().getTime()
            const difference = target - now

            if (difference <= 0) {
                clearInterval(interval)
                return
            }

            const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
            const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
            const s = Math.floor((difference % (1000 * 60)) / 1000)

            setTimeLeft({
                h: h.toString().padStart(2, '0'),
                m: m.toString().padStart(2, '0'),
                s: s.toString().padStart(2, '0'),
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    return (
        <section className="py-12 bg-gradient-to-b from-orange-500/5 to-transparent border-y border-orange-500/10">
            <div className="container-main">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-orange-500/20 text-orange-500 flex items-center justify-center border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                            <Flame className="w-6 h-6 animate-pulse" />
                        </div>
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-black font-[family-name:var(--font-display)] tracking-tight text-white flex items-center gap-2">
                                OFERTAS RELÂMPAGO
                            </h2>
                            <p className="text-sm text-orange-400/80 font-medium">As maiores quedas de preço do dia</p>
                        </div>
                    </div>

                    {/* Countdown Timer */}
                    {mounted && (
                        <div className="flex items-center gap-2 bg-black/40 border border-orange-500/20 px-4 py-2 rounded-lg backdrop-blur-md">
                            <Clock className="w-4 h-4 text-orange-500" />
                            <span className="font-mono text-lg font-bold text-white tracking-widest">
                                {timeLeft.h}<span className="text-orange-500 animate-pulse bg-transparent">:</span>
                                {timeLeft.m}<span className="text-orange-500 animate-pulse bg-transparent">:</span>
                                {timeLeft.s}
                            </span>
                        </div>
                    )}
                </div>

                {/* Horizontal Scrollable Grid */}
                <div className="flex gap-4 sm:gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
                    {products.map((p, i) => (
                        <div key={p.id} className="min-w-[240px] sm:min-w-[280px] w-[70vw] sm:w-[280px] shrink-0 snap-start">
                            <ProductCard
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
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
