export const metadata = {
    title: 'Como Funciona | Achadou',
    description: 'Entenda como o Achadou encontra e rastreia as melhores ofertas dos maiores marketplaces do Brasil.',
}

export default function SobrePage() {
    return (
        <main className="min-h-screen bg-bg-void pt-32 pb-24">
            <div className="container-main max-w-3xl">
                <h1 className="text-3xl sm:text-5xl font-[family-name:var(--font-display)] font-black text-text-white mb-6">
                    A curadoria <span className="text-accent">inteligente</span>.
                </h1>

                <div className="prose prose-invert max-w-none text-text-secondary leading-relaxed space-y-6 text-lg">
                    <p>
                        O Achadou não é apenas mais um buscador de produtos. Nós nascemos com um objetivo simples: trazer a transparência total para o mercado de e-commerce brasileiro.
                    </p>

                    <div className="bg-bg-surface p-8 rounded-2xl border border-border mt-12 mb-12">
                        <h2 className="text-xl font-bold text-text-white mb-4">Como fazemos isso?</h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-6 w-6 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-sm font-bold shrink-0">1</div>
                                <span><strong>Monitoramento Constante:</strong> Nossos motores rastreiam centenas de milhares de produtos nos maiores marketplaces do país todos os minutos.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-6 w-6 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-sm font-bold shrink-0">2</div>
                                <span><strong>Análise de Histórico:</strong> Comparamos o preço atual com o histórico real do item para ter certeza de que o desconto não é uma "metade do dobro".</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-6 w-6 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-sm font-bold shrink-0">3</div>
                                <span><strong>Curadoria Humana:</strong> As ofertas mais gritantes passam por nossos especialistas para garantir que o vendedor é confiável e a oferta é viável.</span>
                            </li>
                        </ul>
                    </div>

                    <p>
                        Não vendemos produtos diretamente. Nós somos o motor de recomendação que conecta você aos parceiros mais confiáveis do mercado (como Mercado Livre, Amazon, Magalu), sempre com foco em quem realmente importa: o consumidor final.
                    </p>
                </div>
            </div>
        </main>
    )
}
