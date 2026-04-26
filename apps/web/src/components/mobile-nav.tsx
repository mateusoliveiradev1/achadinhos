'use client'

import { useState } from 'react'
import { Menu, X, Search } from 'lucide-react'
import { openSearchDialog } from './search-dialog'

export function MobileNav() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="md:hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-text-muted hover:text-text-primary relative z-50 transition-colors"
                aria-label="Menu"
            >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {isOpen && (
                <div className="fixed left-0 w-full top-[60px] h-[calc(100vh-60px)] bg-[#0a0a0b]/98 backdrop-blur-3xl z-50 border-t border-border p-6 overflow-y-auto pb-24">
                    {/* Search */}
                    <div className="mb-8">
                        <div className="relative">
                            <input
                                type="search"
                                placeholder="Buscar produtos..."
                                readOnly
                                onClick={() => {
                                    setIsOpen(false);
                                    openSearchDialog();
                                }}
                                className="w-full h-12 rounded-xl border border-border bg-bg-surface px-4 pl-11 text-[14px] text-text-primary
                                           placeholder:text-text-dim cursor-pointer active:bg-bg-subtle transition-all"
                            />
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-text-dim" strokeWidth={1.5} />
                        </div>
                    </div>

                    {/* Nav Links */}
                    <nav className="flex flex-col gap-2">
                        {[
                            { label: 'Destaques', href: '/#destaques' },
                            { label: 'Categorias', href: '/#categorias' },
                            { label: 'Como Funciona', href: '/#como-funciona' },
                        ].map((item, i) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-4 py-4 rounded-xl text-xl font-bold text-[#f4f4f5] hover:text-[#f59e0b] transition-colors bg-[#ffffff]/5 active:bg-[#ffffff]/10"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    {/* Bottom accent line */}
                    <div className="mt-10 h-1 w-16 rounded-full bg-accent/30 mx-auto" />
                </div>
            )}
        </div>
    )
}
