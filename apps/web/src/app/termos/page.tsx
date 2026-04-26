export const metadata = {
    title: 'Termos de Uso | Achadou',
}

export default function TermosPage() {
    return (
        <main className="min-h-screen bg-bg-void pt-32 pb-24">
            <div className="container-main max-w-3xl">
                <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-display)] font-black text-text-white mb-12">
                    Termos de Uso
                </h1>

                <div className="prose prose-invert max-w-none text-text-secondary leading-relaxed space-y-6">
                    <p>Última atualização: 29 de Março de 2026</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">1. Aceitação dos Termos</h2>
                    <p>Ao acessar e usar a plataforma Achadou, você aceita e concorda em estar vinculado pelos termos e disposições deste acordo.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">2. Natureza do Serviço</h2>
                    <p>O Achadou é um agregador e curador de ofertas e produtos de terceiros (Marketplaces parceiros). Não vendemos produtos, não processamos transações financeiras e não somos responsáveis pela entrega, garantia ou devolução de qualquer item listado na plataforma.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">3. Precisão das Informações</h2>
                    <p>Trabalhamos duro para manter os preços e estoques atualizados através da nossa engine de sincronização. Contudo, devido à natureza dinâmica do e-commerce, os preços e disponibilidades nos marketplaces parceiros podem mudar sem aviso prévio. O preço final válido será sempre o exibido no carrinho de compras do site do parceiro no momento da finalização da compra.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">4. Redirecionamento e Afiliação</h2>
                    <p>Muitos dos links presentes no Achadou são programas de afiliados aprovados pelas maiores plataformas do Brasil (como Amazon Associates, Mercado Livre Afiliados, entre outros). Quando você clica num desses links e compra algo no site parceiro, o Achadou pode receber uma comissão. Isso não altera o preço que você paga pelo produto.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">5. Propriedade Intelectual</h2>
                    <p>Todo o conteúdo gráfico, marca, design system "Obsidian" e software que compõem a plataforma Achadou são de nossa propriedade exclusiva e protegidos pelas leis de propriedade intelectual pertinentes. O scraping não-autorizado do nosso catálogo é expressamente proibido.</p>
                </div>
            </div>
        </main>
    )
}
