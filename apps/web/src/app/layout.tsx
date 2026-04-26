import type { Metadata } from 'next'
import './globals.css'
import { SearchDialog } from '../components/search-dialog'
import { ScrollReveal } from '../components/scroll-reveal'

export const metadata: Metadata = {
    title: {
        template: '%s | Achadou',
        default: 'Achadou — Achados incríveis dos maiores marketplaces do Brasil',
    },
    description:
        'Descubra os melhores produtos e ofertas dos maiores marketplaces do Brasil. Achadou! Seu agregador inteligente de achados.',
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
    openGraph: {
        type: 'website',
        locale: 'pt_BR',
        siteName: 'Achadou',
    },
    twitter: {
        card: 'summary_large_image',
    },
    robots: {
        index: true,
        follow: true,
    },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="pt-BR" suppressHydrationWarning data-scroll-behavior="smooth">
            <body className="min-h-screen antialiased" suppressHydrationWarning>
                {children}
                <SearchDialog />
                <ScrollReveal />
            </body>
        </html>
    )
}
