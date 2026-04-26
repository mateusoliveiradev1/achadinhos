'use client'

import Link from 'next/link'
import { AchadouLogo } from './achadou-logo'
import { MobileNav } from './mobile-nav'
import { Search } from 'lucide-react'
import { openSearchDialog } from './search-dialog'
import { AnnouncementBar } from './announcement-bar'
import { useEffect, useState } from 'react'

const SEARCH_PHRASES = ['"iPhone 15"', '"Kindle 11"', '"Headset Bluetooth"', '"Monitor Gamer"', 'achadinhos...']

export function Header() {
    const [mounted, setMounted] = useState(false)
    const [text, setText] = useState('')
    const [phraseIndex, setPhraseIndex] = useState(0)
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!mounted) return
        const timeout = setTimeout(() => {
            const current = SEARCH_PHRASES[phraseIndex]
            if (!isDeleting) {
                setText(current!.substring(0, text.length + 1))
                if (text === current) {
                    setTimeout(() => setIsDeleting(true), 2000)
                }
            } else {
                setText(current!.substring(0, text.length - 1))
                if (text === '') {
                    setIsDeleting(false)
                    setPhraseIndex((p) => (p + 1) % SEARCH_PHRASES.length)
                }
            }
        }, isDeleting ? 30 : 80)
        return () => clearTimeout(timeout)
    }, [text, isDeleting, phraseIndex, mounted])

    return (
        <header className="sticky top-0 z-50 flex flex-col">
            <AnnouncementBar />
            <div className="glass border-b border-border">
                <div className="container-main flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center shrink-0 group">
                        <AchadouLogo size="sm" />
                    </Link>

                    {/* Center — Search */}
                    <div className="flex-1 max-w-md mx-4 sm:mx-8 hidden sm:block">
                        <div className="relative group/search cursor-pointer" onClick={() => openSearchDialog()}>
                            <div className="absolute inset-0 rounded-[var(--radius-pill)] bg-accent/20 blur-md opacity-0 group-hover/search:opacity-100 transition-opacity duration-500" />
                            <input
                                type="search"
                                placeholder={mounted ? `Buscar por ${text}` : 'Buscar achadinhos...'}
                                readOnly
                                className="relative w-full h-10 rounded-[var(--radius-pill)] border border-border bg-bg-input pl-10 pr-12 text-[13px] text-text-primary
                                           placeholder:text-text-dim cursor-pointer
                                           transition-all duration-300 group-hover/search:border-accent/50 group-hover/search:bg-bg-card
                                           focus:outline-none"
                            />
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-dim group-hover/search:text-accent transition-colors" strokeWidth={1.5} />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-border bg-bg-surface px-1.5 font-mono text-[10px] font-medium text-text-muted">
                                    <span className="text-xs">⌘</span>K
                                </kbd>
                            </div>
                        </div>
                    </div>

                    {/* Right — Nav + Mobile */}
                    <div className="flex items-center gap-1">
                        <div className="hidden md:flex items-center gap-0.5">
                            {['Destaques', 'Categorias', 'Como Funciona'].map((item) => (
                                <a
                                    key={item}
                                    href={`/#${item.toLowerCase().replace(/ /g, '-')}`}
                                    className="link-hover px-3.5 py-2 text-[12px] font-semibold text-text-muted hover:text-accent transition-colors"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                        <MobileNav />
                    </div>
                </div>
            </div>
        </header>
    )
}
