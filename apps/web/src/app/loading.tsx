import { Header } from '../components/header'
import { Footer } from '../components/footer'
import { ProductSkeleton } from '../components/product-skeleton'
import { FloatingParticles } from '../components/floating-particles'

// Generic loading state that mimics the homepage structure
// so navigation feels instantaneous while SSR fetches data.
export default function Loading() {
    return (
        <>
            <Header />
            <main>
                <section className="relative overflow-hidden pt-16 sm:pt-24 pb-20">
                    <FloatingParticles />
                    <div className="container-main relative z-10 flex flex-col items-center text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-bg-surface mb-8">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">Carregando Achados...</span>
                        </div>
                        <div className="h-12 sm:h-20 w-3/4 max-w-2xl bg-bg-surface rounded-xl mx-auto mb-6 relative overflow-hidden">
                            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                        </div>
                        <div className="h-6 w-1/2 max-w-md bg-bg-surface rounded-lg mx-auto relative overflow-hidden">
                            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                        </div>
                    </div>
                </section>

                <section className="pb-20 sm:pb-28">
                    <div className="container-main">
                        <div className="flex items-end justify-between mb-8">
                            <div className="w-48 h-8 rounded bg-bg-surface overflow-hidden relative">
                                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {Array.from({ length: 12 }).map((_, i) => (
                                <ProductSkeleton key={i} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
