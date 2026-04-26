'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X, Loader2, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export const openSearchDialog = () => {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('open-search-dialog'))
    }
}

interface SearchResult {
    id: string
    title: string
    slug: string
    thumbnailUrl: string | null
    currentPrice: number
    originalPrice: number | null
    categoryName: string | null
}

export function SearchDialog() {
    const [isOpen, setIsOpen] = useState(false)
    const [query, setQuery] = useState('')
    const [debouncedQuery, setDebouncedQuery] = useState('')
    const [results, setResults] = useState<SearchResult[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        const handleOpen = () => setIsOpen(true)
        window.addEventListener('open-search-dialog', handleOpen)
        return () => window.removeEventListener('open-search-dialog', handleOpen)
    }, [])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setIsOpen(true)
            }
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isOpen])

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100)
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
            setQuery('')
            setDebouncedQuery('')
            setResults([])
        }
        return () => { document.body.style.overflow = '' }
    }, [isOpen])

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query)
        }, 300)
        return () => clearTimeout(timer)
    }, [query])

    useEffect(() => {
        if (!debouncedQuery.trim()) {
            setResults([])
            return
        }

        let isMounted = true
        setIsLoading(true)

        fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`)
            .then(res => res.json())
            .then(data => {
                if (isMounted) {
                    setResults(data.items || [])
                    setIsLoading(false)
                }
            })
            .catch(() => {
                if (isMounted) setIsLoading(false)
            })

        return () => { isMounted = false }
    }, [debouncedQuery])

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (query.trim()) {
            setIsOpen(false)
            router.push(`/busca?q=${encodeURIComponent(query.trim())}`)
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/80 backdrop-blur-sm anim-fade-in"
            onClick={() => setIsOpen(false)}>
            <div
                className="w-full max-w-2xl bg-bg-elevated border border-border/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col scale-100 transition-transform origin-top"
                onClick={e => e.stopPropagation()}
            >
                {/* Header / Input */}
                <form onSubmit={handleSearch} className="relative flex items-center px-4 border-b border-border/50 bg-bg-surface/50">
                    <Search className="w-6 h-6 text-accent" strokeWidth={1.5} />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar produtos, marcas, categorias..."
                        className="flex-1 bg-transparent border-none h-16 px-4 text-lg text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                        style={{ outline: "none", boxShadow: "none" }}
                        autoComplete="off"
                        spellCheck="false"
                    />
                    {isLoading && <Loader2 className="w-5 h-5 mr-3 text-accent animate-spin" />}
                    <button type="button" onClick={() => setIsOpen(false)} className="hidden sm:flex items-center justify-center p-2 text-text-muted hover:text-text-primary transition-colors bg-bg-input/50 rounded-[var(--radius-sm)] border border-border/50 text-[10px] font-bold h-7 px-3 tracking-widest uppercase">
                        ESC
                    </button>
                </form>

                {/* Results Area */}
                {query.trim() ? (
                    <div className="max-h-[60vh] overflow-y-auto p-2">
                        {results.length > 0 ? (
                            <>
                                <div className="px-3 py-2 text-xs font-semibold text-text-muted tracking-wider uppercase">
                                    Sugestões de Produtos
                                </div>
                                {results.map(product => (
                                    <Link
                                        key={product.id}
                                        href={`/produto/${product.slug}`}
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-bg-card transition-colors group"
                                    >
                                        <div className="w-12 h-12 rounded-lg bg-bg-surface overflow-hidden shrink-0 border border-border group-hover:border-accent/30 transition-colors">
                                            {product.thumbnailUrl ? (
                                                <img src={product.thumbnailUrl} alt={product.title} className="w-full h-full object-cover object-center" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-text-dim text-[10px]">Sem img</div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-[14px] font-medium text-text-primary truncate group-hover:text-accent transition-colors">
                                                {product.title}
                                            </h4>
                                            {product.categoryName && (
                                                <p className="text-[12px] text-text-muted">{product.categoryName}</p>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[14px] font-bold text-text-white">
                                                R$ {product.currentPrice.toFixed(2).replace('.', ',')}
                                            </p>
                                            {product.originalPrice && product.originalPrice > product.currentPrice && (
                                                <p className="text-[11px] text-text-muted line-through">
                                                    R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                                                </p>
                                            )}
                                        </div>
                                    </Link>
                                ))}

                                <button
                                    onClick={handleSearch}
                                    className="w-full mt-2 flex items-center justify-between p-4 rounded-xl text-[13px] font-semibold text-accent hover:bg-accent-glow border border-transparent hover:border-accent/20 transition-all group"
                                >
                                    Ver todos os resultados para "{query}"
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </button>
                            </>
                        ) : (
                            !isLoading && (
                                <div className="py-12 text-center flex flex-col items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-bg-surface flex items-center justify-center mb-4">
                                        <Search className="w-5 h-5 text-text-dim" />
                                    </div>
                                    <p className="text-text-primary font-medium text-[15px]">Nenhum achadinho encontrado</p>
                                    <p className="text-text-muted text-[13px] mt-1">Tente buscar por outros termos ou categorias.</p>
                                </div>
                            )
                        )}
                    </div>
                ) : (
                    <div className="p-6">
                        <p className="text-xs font-semibold text-text-muted tracking-wider uppercase mb-4">
                            Buscas Populares
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['Smartphone', 'Notebook', 'Smart TV', 'Geladeira', 'Tênis'].map(term => (
                                <button
                                    key={term}
                                    type="button"
                                    onClick={() => {
                                        setQuery(term);
                                        inputRef.current?.focus();
                                    }}
                                    className="px-3 py-1.5 rounded-full bg-bg-surface border border-border/50 text-sm text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
                                >
                                    {term}
                                </button>
                            ))}
                        </div>

                        <p className="text-xs font-semibold text-text-muted tracking-wider uppercase mt-8 mb-4">
                            Categorias Populares
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {[
                                { name: 'Eletrônicos', slug: 'eletronicos' },
                                { name: 'Casa e Decoração', slug: 'casa-e-decoracao' },
                                { name: 'Moda', slug: 'moda' },
                                { name: 'Esportes', slug: 'esportes' },
                            ].map(cat => (
                                <Link
                                    key={cat.slug}
                                    href={`/categoria/${cat.slug}`}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 p-3 rounded-xl bg-bg-surface/50 border border-transparent hover:border-border/50 hover:bg-bg-surface transition-all group"
                                >
                                    <div className="w-8 h-8 rounded-full bg-bg-input flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                                        <Search className="w-3.5 h-3.5 text-text-muted group-hover:text-accent transition-colors" />
                                    </div>
                                    <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                                        {cat.name}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
