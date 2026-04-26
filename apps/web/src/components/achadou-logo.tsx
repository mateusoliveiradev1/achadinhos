'use client'

import { useId } from 'react'

/**
 * Achadou Logo v2 — Premium SVG with animated gradient icon
 * Icon concept: Letter "A" formed as a location pin / price tag
 * with a subtle check mark inside — "Achou o achado!"
 */

interface LogoProps {
    variant?: 'full' | 'icon' | 'mono'
    size?: 'sm' | 'md' | 'lg' | 'xl'
    className?: string
    dark?: boolean
}

const SIZES = {
    sm: { icon: 30, text: 17, gap: 7 },
    md: { icon: 36, text: 22, gap: 9 },
    lg: { icon: 44, text: 30, gap: 11 },
    xl: { icon: 56, text: 40, gap: 14 },
}

export function AchadouLogo({ variant = 'full', size = 'md', className = '', dark = false }: LogoProps) {
    const s = SIZES[size]
    const baseId = useId()
    const uid = `logo-${size}-${baseId.replace(/:/g, '')}`

    const iconBadge = (
        <svg
            width={s.icon}
            height={s.icon}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-3deg]"
        >
            <defs>
                <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="50%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#EAB308" />
                </linearGradient>
                <linearGradient id={`${uid}-shine`} x1="0" y1="0" x2="48" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="45%" stopColor="rgba(255,255,255,0.18)" />
                    <stop offset="55%" stopColor="rgba(255,255,255,0.18)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
            </defs>

            {/* Background rounded square */}
            <rect width="48" height="48" rx="14" fill={`url(#${uid}-bg)`} />

            {/* Shine overlay */}
            <rect width="48" height="24" rx="14" fill={`url(#${uid}-shine)`} opacity="0.6" />

            {/* Letter A as price tag / pin — bold geometric */}
            <path
                d="M24 10L14 34h4.5l2-5h7l2 5H34L24 10zm-1.8 15L24 19.5l1.8 5.5h-3.6z"
                fill="white"
                fillOpacity="0.95"
            />

            {/* Small check mark at bottom-right corner */}
            <path
                d="M33 35l2 2 4-4"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity="0.85"
            />
        </svg>
    )

    if (variant === 'icon') {
        return <div className={`inline-flex ${className}`}>{iconBadge}</div>
    }

    const textColor = dark ? 'text-zinc-900' : 'text-white'

    return (
        <div className={`inline-flex items-center ${className}`} style={{ gap: s.gap }}>
            {iconBadge}
            <div className="flex flex-col leading-none">
                <span
                    className="font-[family-name:var(--font-display)] font-black tracking-[-0.04em] flex items-baseline"
                    style={{ fontSize: s.text, lineHeight: 1 }}
                >
                    <span className={`${dark ? 'text-zinc-900' : 'bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent'}`}>
                        achad
                    </span>
                    <span className={textColor}>
                        ou
                    </span>
                    <span
                        className="text-orange-400 font-black"
                        style={{ fontSize: s.text * 0.75, marginLeft: 1 }}
                    >
                        .
                    </span>
                </span>
                {size === 'lg' || size === 'xl' ? (
                    <span
                        className="font-[family-name:var(--font-mono)] uppercase tracking-[0.25em] text-text-muted mt-1"
                        style={{ fontSize: Math.max(8, s.text * 0.32) }}
                    >
                        seus achados aqui
                    </span>
                ) : null}
            </div>
        </div>
    )
}
