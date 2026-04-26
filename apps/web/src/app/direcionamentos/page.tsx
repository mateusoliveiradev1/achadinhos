import { ArrowRight, Link as LinkIcon, ShieldCheck } from 'lucide-react'

export const metadata = {
    title: 'Política de Redirecionamentos | Achadou',
}

export default function DirecionamentosPage() {
    return (
        <main className="min-h-screen bg-bg-void pt-32 pb-24">
            <div className="container-main max-w-3xl">
                <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-display)] font-black text-text-white mb-6">
                    Redirecionamentos & Afiliações
                </h1>

                <div className="prose prose-invert max-w-none text-text-secondary leading-relaxed space-y-6">
                    <p className="text-lg text-text-primary mb-8">
                        Nós acreditamos numa web baseada em total transparência. Esta página explica de onde vêm os links do Achadou e como nosso modelo de negócio funciona.
                    </p>

                    <div className="grid gap-6 sm:grid-cols-2 mb-12">
                        <div className="bg-bg-surface p-6 rounded-2xl border border-border">
                            <ShieldCheck className="w-8 h-8 text-accent mb-4" />
                            <h3 className="text-lg font-bold text-text-white mb-2">Segurança em Primeiro Lugar</h3>
                            <p className="text-sm text-text-muted">Todos os links gerados na plataforma levam diretamente para a página do produto nas lojas oficias. Não usamos encurtadores obscuros.</p>
                        </div>
                        <div className="bg-bg-surface p-6 rounded-2xl border border-border">
                            <LinkIcon className="w-8 h-8 text-accent mb-4" />
                            <h3 className="text-lg font-bold text-text-white mb-2">Comissões de Afiliados</h3>
                            <p className="text-sm text-text-muted">Muitos links de "Ver Oferta" são links de afiliados. Se você comprar, recebemos uma pequena comissão (sem alterar o seu preço final).</p>
                        </div>
                    </div>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">Como identifico os links?</h2>
                    <p>Sempre que você clica em um grande botão laranja de "Ir para a loja" ou "Ver no parceiro", nós deixamos claro visualmente (através do ícone de saída <ArrowRight className="inline-block w-4 h-4 mx-1" />) de que você está saindo do ambiente do Achadou em direção a um dos nossos marketplaces curados.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">As comissões afetam as notas ou o ranking?</h2>
                    <p><strong>De forma alguma!</strong> Nossa curadoria é puramente matemática e analítica. O algoritmo destaca produtos com as maiores quedas de preço reais ou maior popularidade natural (relevância). Nenhuma loja pode "pagar" para subir artificialmente no ranking orgânico da plataforma das categorias e nem ditar que os achadinhos deles sejam mais avaliados.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">Nossos parceiros oficiais</h2>
                    <p>Nós trabalhamos com as APIs públicas e redes de afiliados consolidadas do mercado brasileiro, em conformidade total com os termos impostos por cada parceiro (Mercado Livre, Magalu, Amazon Brasil, etc).</p>
                </div>
            </div>
        </main>
    )
}
