'use client'

import Link from 'next/link'
import {
    Smartphone,
    Monitor,
    Sofa,
    Shirt,
    Gamepad2,
    Dumbbell,
    BookOpen,
    CarFront
} from 'lucide-react'

// Retail-style circular categories with premium illuminated hover states
const CATEGORIES = [
    { name: 'Celulares', icon: Smartphone, slug: 'celulares', hoverColor: 'group-hover:bg-blue-500/20 group-hover:text-blue-400 group-hover:border-blue-500/50 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]' },
    { name: 'Informática', icon: Monitor, slug: 'informatica', hoverColor: 'group-hover:bg-purple-500/20 group-hover:text-purple-400 group-hover:border-purple-500/50 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]' },
    { name: 'Casa', icon: Sofa, slug: 'casa', hoverColor: 'group-hover:bg-orange-500/20 group-hover:text-orange-400 group-hover:border-orange-500/50 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]' },
    { name: 'Moda', icon: Shirt, slug: 'moda', hoverColor: 'group-hover:bg-pink-500/20 group-hover:text-pink-400 group-hover:border-pink-500/50 group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]' },
    { name: 'Gamer', icon: Gamepad2, slug: 'gamer', hoverColor: 'group-hover:bg-green-500/20 group-hover:text-green-400 group-hover:border-green-500/50 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]' },
    { name: 'Esportes', icon: Dumbbell, slug: 'esportes', hoverColor: 'group-hover:bg-red-500/20 group-hover:text-red-400 group-hover:border-red-500/50 group-hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]' },
    { name: 'Livros', icon: BookOpen, slug: 'livros', hoverColor: 'group-hover:bg-amber-500/20 group-hover:text-amber-400 group-hover:border-amber-500/50 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]' },
    { name: 'Automóveis', icon: CarFront, slug: 'automotivo', hoverColor: 'group-hover:bg-cyan-500/20 group-hover:text-cyan-400 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]' },
]

export function CategoryPills() {
    return (
        <section className="py-8 border-b border-border/50">
            <div className="container-main">
                <div className="flex gap-4 sm:gap-6 lg:gap-8 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2 justify-start md:justify-center">
                    {CATEGORIES.map((cat, i) => (
                        <Link
                            key={cat.slug}
                            href={`/?category=${cat.slug}#destaques`}
                            className={`flex flex-col items-center justify-center gap-3 shrink-0 snap-start anim-up delay-${i + 1} group w-[76px] sm:w-[92px]`}
                        >
                            {/* Glassmorphic Circle that illuminates on hover */}
                            <div className={`w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center transition-all duration-500 group-hover:scale-110 ${cat.hoverColor}`}>
                                <cat.icon className="w-7 h-7 sm:w-8 sm:h-8 opacity-70 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
                            </div>
                            <span className="text-[12px] sm:text-[13px] font-semibold text-text-muted group-hover:text-white text-center truncate w-full transition-colors duration-300">
                                {cat.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
