import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { AchadouLogo } from './achadou-logo'

const FOOTER_LINKS = [
    {
        title: 'Navegar',
        links: [
            { label: 'Destaques', href: '/?sort=discount' },
            { label: 'Categorias', href: '/#categorias' },
            { label: 'Como Funciona', href: '/sobre' }
        ]
    },
    {
        title: 'Plataforma',
        links: [
            { label: 'Painel Curador', href: process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3001', external: true },
            { label: 'Reportar Preço', href: '/reportar-preco' },
            { label: 'Sugerir Parceiro', href: '/sugerir-parceiro' }
        ]
    },
    {
        title: 'Legal',
        links: [
            { label: 'Termos de Uso', href: '/termos' },
            { label: 'Privacidade', href: '/privacidade' },
            { label: 'Redirecionamentos', href: '/direcionamentos' }
        ]
    },
]

export function Footer() {
    return (
        <footer className="border-t border-border bg-bg-void relative overflow-hidden">
            {/* Subtle top glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent"></div>

            <div className="container-main py-16 sm:py-24">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 relative z-10">
                    {/* Brand */}
                    <div className="lg:col-span-4 lg:pr-8">
                        <Link href="/" className="inline-flex mb-6 group">
                            <AchadouLogo size="md" />
                        </Link>
                        <p className="text-[14px] text-text-muted leading-relaxed mb-8">
                            Curadoria inteligente dos maiores marketplaces do Brasil. Encontre, compare e compre com confiança.
                        </p>
                        <div className="flex gap-3">
                            {['IG', 'X', 'TT'].map((s) => (
                                <button key={s} type="button" className="h-10 w-10 rounded-full border border-border/50 bg-bg-surface flex items-center justify-center text-text-secondary hover:border-accent/40 hover:text-accent hover:bg-accent/5 transition-all text-xs font-bold tracking-wider">
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-12">
                        {FOOTER_LINKS.map((col) => (
                            <div key={col.title}>
                                <p className="text-[11px] font-bold text-text-primary tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                                    {col.title}
                                </p>
                                <ul className="space-y-4">
                                    {col.links.map((l) => (
                                        <li key={l.label}>
                                            {l.external ? (
                                                <a
                                                    href={l.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex items-center gap-1.5 text-[14px] text-text-muted hover:text-accent transition-colors"
                                                >
                                                    <span>{l.label}</span>
                                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                                </a>
                                            ) : (
                                                <Link
                                                    href={l.href}
                                                    className="inline-block text-[14px] text-text-muted hover:text-text-primary hover:translate-x-1 transition-all"
                                                >
                                                    {l.label}
                                                </Link>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-20 pt-8 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="h-5 w-5 rounded bg-accent/10 flex items-center justify-center border border-accent/20">
                            <span className="text-accent font-[family-name:var(--font-display)] text-[9px] font-bold">A</span>
                        </div>
                        <p className="text-[12px] text-text-muted font-medium">© {new Date().getFullYear()} Achadou. Todos os direitos reservados.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <p className="text-[11px] text-text-dim font-[family-name:var(--font-mono)] tracking-wider uppercase">Feito no Brasil 🇧🇷</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
