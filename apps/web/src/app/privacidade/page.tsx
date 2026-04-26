export const metadata = {
    title: 'Política de Privacidade | Achadou',
}

export default function PrivacidadePage() {
    return (
        <main className="min-h-screen bg-bg-void pt-32 pb-24">
            <div className="container-main max-w-3xl">
                <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-display)] font-black text-text-white mb-12">
                    Política de Privacidade
                </h1>

                <div className="prose prose-invert max-w-none text-text-secondary leading-relaxed space-y-6">
                    <p>Última atualização: 29 de Março de 2026</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">1. Informações que Coletamos</h2>
                    <p>O Achadou preza pelo minimalismo e pela privacidade by design. Como plataforma de curadoria aberta, você pode navegar e buscar produtos sem sequer criar uma conta. Coletamos apenas as informações absolutamente necessárias para a operação da plataforma, como dados de uso anonimizados (analytics) para entender quais categorias e produtos são mais populares.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">2. Cookies e Tecnologias de Rastreamento</h2>
                    <p>Utilizamos cookies essenciais para garantir o funcionamento técnico do site e cookies analíticos (como PostHog) de forma agregada. Quando você é redirecionado para um site parceiro (ex: Mercado Livre), nossos links contêm identificadores de afiliação que informam ao parceiro que você veio do Achadou, mas nós não recebemos nenhum dado pessoal seu oriundo dessa compra.</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">3. Como Usamos Seus Dados</h2>
                    <p>Se você decidir criar uma conta ou se inscrever na nossa newsletter, usaremos seu e-mail exclusivamente para os fins consentidos: envio de alertas de preço, novidades e recuperação de conta. O Achadou jamais vende ou compartilha seus dados de contato com terceiros (nem mesmo com nossos parceiros lojistas).</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">4. Segurança</h2>
                    <p>Contamos com infraestrutura moderna hospedada na Vercel e bancos de dados gerenciados e protegidos (Neon Postgres) para manter suas informações a salvo de acessos não autorizados. Implementamos padrões de criptografia de ponta a ponta nas transmissões de dados (HTTPS).</p>

                    <h2 className="text-xl font-bold text-text-white mt-8 mb-4">5. Seus Direitos (LGPD)</h2>
                    <p>Em conformidade com a Lei Geral de Proteção de Dados (LGPD), você tem o direito de solicitar acesso, correção, anonimização ou exclusão dos seus dados pessoais armazenados por nós a qualquer momento. Para exercer estes direitos, entre em contato através do nosso canal de atendimento: privacy@achadou.com.br.</p>
                </div>
            </div>
        </main>
    )
}
