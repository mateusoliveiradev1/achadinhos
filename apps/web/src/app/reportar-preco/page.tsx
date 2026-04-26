export const metadata = {
    title: 'Reportar Preço Incorreto | Achadou',
}

export default function ReportPricePage() {
    return (
        <main className="min-h-screen bg-bg-void pt-32 pb-24">
            <div className="container-main max-w-2xl">
                <h1 className="text-3xl font-[family-name:var(--font-display)] font-black text-text-white mb-4">
                    Reportar Preço
                </h1>
                <p className="text-text-muted mb-12">
                    Encontrou um erro de preço ou uma oferta que expirou muito rápido? Nos avise para que possamos corrigir nossa inteligência.
                </p>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">URL da oferta no Achadou</label>
                        <input type="url" placeholder="https://achadou.com.br/produto/..." className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-white focus:outline-none focus:border-accent/50" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Preço Correto (R$)</label>
                        <input type="text" placeholder="0,00" className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-white focus:outline-none focus:border-accent/50" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Detalhes (Opcional)</label>
                        <textarea rows={4} placeholder="O estoque acabou, ou o vendedor alterou o anúncio..." className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-white focus:outline-none focus:border-accent/50 resize-none"></textarea>
                    </div>

                    <button type="button" className="bg-text-white text-bg-void font-bold py-4 px-8 rounded-xl hover:bg-accent transition-colors w-full sm:w-auto">
                        Enviar Relatório
                    </button>
                </form>
            </div>
        </main>
    )
}
