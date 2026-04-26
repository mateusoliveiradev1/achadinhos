'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, Library, Tags, RefreshCw, Menu, X, Search, LogOut } from 'lucide-react'
import { logout } from '../app/(auth)/login/action'

const NAV = [
    { label: 'Visão geral', href: '/', icon: LayoutDashboard },
    { label: 'Produtos', href: '/produtos', icon: Package },
    { label: 'Coleções', href: '/colecoes', icon: Library },
    { label: 'Categorias', href: '/categorias', icon: Tags },
    { label: 'Sincronização', href: '/sync', icon: RefreshCw },
]

export function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <div className="grain flex min-h-screen">
            {/* ─── DESKTOP SIDEBAR ─────────────────── */}
            <aside className="hidden lg:flex w-56 flex-col border-r border-paper-deep bg-cream sticky top-0 h-screen">
                <div className="px-6 py-5 border-b border-paper-deep">
                    <Link href="/" className="flex items-baseline gap-px">
                        <span className="font-[family-name:var(--font-display)] text-xl text-ink">Achadou</span>
                        <span className="font-[family-name:var(--font-display)] text-xl italic text-accent">.</span>
                    </Link>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted/40">
                        Admin Workspace
                    </p>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1">
                    {NAV.map((item) => {
                        const isActive = pathname === item.href
                        const Icon = item.icon
                        return (
                            <Link key={item.href} href={item.href}
                                className={`nav-link flex items-center gap-3 px-3 py-2.5 text-[13px] rounded-sm transition-all
                                    ${isActive ? 'nav-active bg-accent-muted text-accent-text font-semibold' : 'text-ink-muted hover:bg-paper-warm'}
                                `}>
                                <Icon className={`h-4 w-4 ${isActive ? 'text-accent' : 'text-ink-muted/50'}`} strokeWidth={isActive ? 2.5 : 2} />
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="px-5 py-4 border-t border-paper-deep bg-paper-warm/50">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-ink text-cream text-[11px] font-bold flex items-center justify-center rounded-sm">
                            A
                        </div>
                        <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-ink truncate pt-0.5">Admin User</p>
                            <p className="text-[11px] text-ink-muted/50 truncate">admin@achadou.com.br</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ─── MOBILE DRAWER OVERLAY ───────────── */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                    <div className="fixed inset-0 bg-ink/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                    <div className="relative w-64 max-w-[80vw] bg-cream h-full flex flex-col border-r border-paper-deep shadow-2xl animate-fade-in">
                        <div className="px-5 py-4 border-b border-paper-deep flex items-center justify-between">
                            <Link href="/" className="flex items-baseline gap-px" onClick={() => setIsMobileMenuOpen(false)}>
                                <span className="font-[family-name:var(--font-display)] text-xl text-ink">Achadou</span>
                                <span className="font-[family-name:var(--font-display)] text-xl italic text-accent">.</span>
                            </Link>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 text-ink-muted hover:text-ink">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                            {NAV.map((item) => {
                                const isActive = pathname === item.href
                                const Icon = item.icon
                                return (
                                    <Link key={item.href} href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`nav-link flex items-center gap-3 px-3 py-3 text-[14px] rounded-sm
                                            ${isActive ? 'nav-active bg-accent-muted text-accent-text font-semibold' : 'text-ink-muted'}`}>
                                        <Icon className={`h-4 w-4 ${isActive ? 'text-accent' : 'text-ink-muted/50'}`} strokeWidth={isActive ? 2.5 : 2} />
                                        {item.label}
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>
                </div>
            )}

            {/* ─── MAIN AREA ───────────────────── */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="sticky top-0 z-40 flex items-center justify-between border-b border-paper-deep bg-paper/95 backdrop-blur-md px-4 py-3 sm:px-6 sm:py-3.5">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-1.5 -ml-1.5 text-ink-muted hover:text-ink transition-colors">
                            <Menu className="h-5 w-5" />
                        </button>

                        <div className="lg:hidden flex items-baseline gap-px ml-1">
                            <span className="font-[family-name:var(--font-display)] text-lg text-ink">V</span>
                            <span className="font-[family-name:var(--font-display)] text-lg italic text-accent">.</span>
                        </div>

                        <div className="relative hidden sm:block">
                            <Search className="absolute left-3 top-2 h-4 w-4 text-ink-muted/30" />
                            <input type="search" placeholder="Buscar no catálogo..."
                                className="h-8 w-64 border border-paper-deep bg-paper-warm px-3 pl-9 text-[13px] text-ink placeholder:text-ink-muted/40
                                           focus:border-accent focus:outline-none transition-all lg:w-80" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink-muted/40 hidden sm:block">
                            {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </span>
                        <div className="h-4 w-px bg-paper-deep hidden sm:block"></div>
                        <form action={logout}>
                            <button type="submit" className="text-ink-muted hover:text-red-500 transition-colors flex items-center justify-center p-1" title="Sair do Painel">
                                <LogOut className="h-4 w-4" />
                            </button>
                        </form>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
