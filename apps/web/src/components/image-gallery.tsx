'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ImageGalleryProps {
    images: Array<{ id: string; url: string; altText?: string | null }>
    thumbnailUrl: string | null
    title: string
    source: string
}

export function ImageGallery({ images, thumbnailUrl, title, source }: ImageGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0)

    const allImages = images.length > 0
        ? images
        : thumbnailUrl
            ? [{ id: 'thumb', url: thumbnailUrl, altText: title }]
            : []

    if (allImages.length === 0) {
        return (
            <div className="surface aspect-square lg:aspect-[4/3] flex items-center justify-center p-8 rounded-[var(--radius-xl)]">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-text-dim">
                    Imagem Indisponível
                </p>
            </div>
        )
    }

    const nextImage = () => {
        setActiveIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
    }

    const prevImage = () => {
        setActiveIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
    }

    return (
        <div className="flex flex-col gap-3">
            {/* Main Image */}
            <div className="image-glow surface aspect-square lg:aspect-[4/3] relative flex items-center justify-center p-8 sm:p-14 rounded-[var(--radius-xl)] overflow-hidden group">
                {/* Source tag */}
                <span className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-[var(--radius-pill)] bg-black/60 backdrop-blur-sm font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-[0.15em] text-text-dim">
                    {source.toUpperCase()}
                </span>

                {allImages.length > 1 && (
                    <>
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 flex items-center justify-center rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110"
                            aria-label="Imagem anterior"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 flex items-center justify-center rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110"
                            aria-label="Próxima imagem"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </>
                )}

                <img
                    src={allImages[activeIndex]!.url}
                    alt={allImages[activeIndex]!.altText ?? title}
                    className="h-full w-full object-contain relative z-10 transition-transform duration-700 group-hover:scale-[1.04]"
                />
            </div>

            {/* Thumbnail strip */}
            {allImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                    {allImages.map((img, i) => (
                        <button
                            key={img.id}
                            onClick={() => setActiveIndex(i)}
                            className={`h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0 overflow-hidden rounded-[var(--radius-md)] border bg-bg-surface flex items-center justify-center p-1.5
                                       transition-all duration-300 cursor-pointer
                                       ${i === activeIndex
                                    ? 'border-accent shadow-[0_0_16px_-2px_var(--color-accent-glow)] opacity-100'
                                    : 'border-border opacity-40 hover:opacity-70 hover:border-border-hover'
                                }`}
                        >
                            <img src={img.url} alt={img.altText ?? ''} className="h-full w-full object-contain" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
