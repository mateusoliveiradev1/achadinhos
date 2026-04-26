export const metadata = {
    title: 'Sugerir Parceiro | Achadou',
}

export default function SugerirParceiroPage() {
    return (
        <main className="min-h-screen bg-bg-void pt-32 pb-24">
            <div className="container-main max-w-2xl">
                <h1 className="text-3xl font-[family-name:var(--font-display)] font-black text-text-white mb-4">
                    Sugerir Parceiro <span className="text-accent">Achadou</span>
                </h1>
                <p className="text-text-muted mb-12">
                    Conhece uma loja de confiança com descontos absurdos que ainda não está no Achadou? Mande a sugestão!
                </p>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Nome da Loja</label>
                        <input type="text" placeholder="Ex: Fast Shop, KaBuM!..." className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-white focus:outline-none focus:border-accent/50" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">URL do site</label>
                        <input type="url" placeholder="https://www..." className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-white focus:outline-none focus:border-accent/50" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Por que devemos adicioná-los?</label>
                        <textarea rows={4} placeholder="Eles têm as melhores ofertas de hardware..." className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-white focus:outline-none focus:border-accent/50 resize-none"></textarea>
                    </div>

                    <button type="button" className="bg-accent text-black font-bold py-4 px-8 rounded-xl hover:bg-accent-hover transition-colors w-full sm:w-auto">
                        Sugerir Loja
                    </button>
                </form>
            </div>
        </main>
    )
}
