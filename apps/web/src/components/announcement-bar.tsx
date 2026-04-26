'use client'

const PHRASES = [
    'Ofertas atualizadas a cada 30 min',
    'Lojas 100% Verificadas',
    'Fique de olho no frete grátis na loja final',
    'Os melhores achados do Brasil'
]

export function AnnouncementBar() {
    return (
        <div className="bg-accent text-black overflow-hidden relative flex items-center h-8 text-[11px] font-[family-name:var(--font-mono)] font-semibold tracking-[0.1em] uppercase">
            <div className="flex animate-[marquee_25s_linear_infinite] whitespace-nowrap w-max">
                {/* Content repeated twice for infinite effect */}
                {[...Array(2)].map((_, i) => (
                    <div key={i} className="flex items-center">
                        {PHRASES.map((phrase, j) => (
                            <div key={j} className="flex items-center">
                                <span className="px-6">{phrase}</span>
                                {/* Premium 4-point star separator */}
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-black/30">
                                    <path d="M12 0C12 11.0457 24 12 24 12C12.9543 12 12 24 12 24C12 12.9543 0 12 0 12C11.0457 12 12 0 12 0Z" fill="currentColor" />
                                </svg>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            {/* Gradient overlays for smooth fading edges */}
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-accent to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-accent to-transparent z-10" />
        </div>
    )
}
