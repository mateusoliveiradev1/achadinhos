import { createDb, products, productClicks, syncJobs, productCollections } from '@vitrio/db'
import { eq, sql, gte } from 'drizzle-orm'
import { validateServerEnv } from '@vitrio/config'

export default async function AdminDashboard() {
    const env = validateServerEnv(process.env as Record<string, string>)
    const db = createDb(env.DATABASE_URL)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

    const [activeProducts] = await db
        .select({ count: sql<number>`count(*)` })
        .from(products)
        .where(eq(products.isAvailable, true))

    const [totalClicks] = await db
        .select({ count: sql<number>`count(*)` })
        .from(productClicks)
        .where(gte(productClicks.clickedAt, sevenDaysAgo))

    const [jobCount] = await db.select({ count: sql<number>`count(*)` }).from(syncJobs)
    const [collectionCount] = await db.select({ count: sql<number>`count(*)` }).from(productCollections)

    const stats = [
        { label: 'Produtos ativos', value: activeProducts?.count ?? 0, sub: '+12 esta semana', icon: '▤' },
        { label: 'Cliques (7d)', value: totalClicks?.count ?? 0, sub: 'vs 7d anteriores', icon: '◉' },
        { label: 'Sync Jobs', value: jobCount?.count ?? 0, sub: 'executados', icon: '⟳' },
        { label: 'Coleções', value: collectionCount?.count ?? 0, sub: 'ativas', icon: '▦' },
    ]

    const recentProducts = await db
        .select({
            id: products.id,
            title: products.title,
            source: products.source,
            currentPrice: products.currentPrice,
            status: products.status,
            createdAt: products.createdAt,
        })
        .from(products)
        .orderBy(sql`${products.createdAt} desc`)
        .limit(6)

    return (
        <div className="max-w-5xl mx-auto">
            {/* Page header */}
            <div className="mb-6 sm:mb-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-1">
                    Painel de controle
                </p>
                <h1 className="font-[family-name:var(--font-display)] text-2xl text-ink sm:text-3xl">
                    Visão geral
                </h1>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 mb-6 sm:mb-8">
                {stats.map((s) => (
                    <div key={s.label} className="stat-card bg-cream p-4 sm:p-5">
                        <div className="flex items-start justify-between mb-3">
                            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink-muted/50">
                                {s.label}
                            </span>
                            <span className="text-[11px] text-ink-muted/25 font-[family-name:var(--font-mono)]">
                                {s.icon}
                            </span>
                        </div>
                        <p className="font-[family-name:var(--font-display)] text-2xl text-ink sm:text-3xl">
                            {String(s.value)}
                        </p>
                        <p className="mt-1 text-[10px] text-ink-muted/40">{s.sub}</p>
                    </div>
                ))}
            </div>

            {/* Activity feed */}
            <div className="border border-paper-deep bg-cream overflow-hidden">
                <div className="flex items-baseline justify-between border-b border-paper-deep px-4 py-3 sm:px-5">
                    <h2 className="text-[13px] font-semibold text-ink">Atividade recente</h2>
                    <span className="text-[9px] uppercase tracking-[0.15em] text-ink-muted/40 font-[family-name:var(--font-mono)]">
                        últimos produtos
                    </span>
                </div>

                <div className="overflow-x-auto">
                    {recentProducts.length > 0 ? (
                        <div className="min-w-[500px]">
                            {recentProducts.map((p) => (
                                <div key={p.id} className="tbl-row flex items-center justify-between px-4 py-3 sm:px-5 gap-4">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className="shrink-0 badge bg-paper-warm text-ink-muted/50">
                                            {p.source.slice(0, 2).toUpperCase()}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-[13px] font-medium text-ink truncate">{p.title}</p>
                                            <p className="text-[10px] text-ink-muted/40">
                                                {p.source} · {new Date(p.createdAt).toLocaleDateString('pt-BR')}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 shrink-0">
                                        <span className="font-[family-name:var(--font-mono)] text-[12px] text-ink hidden sm:block">
                                            R$ {Number(p.currentPrice).toFixed(2).replace('.', ',')}
                                        </span>
                                        <span className={`badge ${p.status === 'active' ? 'bg-success-bg text-success'
                                            : p.status === 'draft' ? 'bg-warning-bg text-warning'
                                                : 'bg-paper-warm text-ink-muted/50'
                                            }`}>
                                            {p.status === 'active' ? 'Ativo'
                                                : p.status === 'draft' ? 'Rascunho'
                                                    : p.status === 'inactive' ? 'Inativo'
                                                        : p.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-5 py-16 text-center">
                            <p className="font-[family-name:var(--font-display)] text-lg text-ink-muted/30 italic mb-1">
                                Nenhuma atividade
                            </p>
                            <p className="text-[12px] text-ink-muted/30">
                                Execute uma sincronização para importar produtos.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
