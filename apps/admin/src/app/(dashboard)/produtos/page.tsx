// ─────────────────────────────────────────────────────────
// Admin Products Page
// ─────────────────────────────────────────────────────────

import { createDb } from '@vitrio/db'
import { CurationService } from '@vitrio/core'

const db = createDb(process.env.DATABASE_URL!)
const productStatuses = ['draft', 'active', 'inactive', 'archived'] as const

type ProductStatus = (typeof productStatuses)[number]

function parseProductStatus(value: string | undefined): ProductStatus | undefined {
    if (productStatuses.includes(value as ProductStatus)) {
        return value as ProductStatus
    }
    return undefined
}

export default async function AdminProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>
}) {
    const query = await searchParams
    const curation = new CurationService(db)

    const page = Number(query.page) || 1
    const status = parseProductStatus(query.status)
    const search = query.search || undefined

    const result = await curation.listProductsForCuration({
        page,
        pageSize: 20,
        status,
        search,
    })

    return (
        <div className="max-w-[70rem] mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-1">
                        Catálogo
                    </p>
                    <h1 className="font-[family-name:var(--font-display)] text-2xl text-ink sm:text-3xl">
                        Produtos
                    </h1>
                </div>
                <a
                    href="/sync"
                    className="btn-primary inline-flex px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em]"
                >
                    Sincronizar ML
                </a>
            </div>

            {/* Filters */}
            <div className="border border-paper-deep bg-cream p-4 mb-6 flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                    <form method="GET" action="/produtos" className="flex gap-2">
                        <input
                            type="text"
                            name="search"
                            defaultValue={search}
                            placeholder="Buscar por título ou ID..."
                            className="flex-1 border border-paper-deep bg-paper-warm px-3 py-2 text-[13px] text-ink placeholder:text-ink-muted/40 focus:border-accent focus:outline-none transition-colors"
                        />
                        {status && <input type="hidden" name="status" value={status} />}
                        <button type="submit" className="border border-paper-deep bg-paper-warm hover:bg-paper-deep px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors">
                            Buscar
                        </button>
                    </form>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
                    {['Todos', 'draft', 'active', 'inactive'].map((s) => (
                        <a
                            key={s}
                            href={`/produtos?page=1${s !== 'Todos' ? `&status=${s}` : ''}${search ? `&search=${search}` : ''}`}
                            className={`shrink-0 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors border ${(status === s) || (s === 'Todos' && !status)
                                    ? 'bg-accent-muted border-accent text-accent-text'
                                    : 'bg-cream border-paper-deep text-ink-muted hover:bg-paper-warm'
                                }`}
                        >
                            {s === 'Todos' ? 'Todos' : s === 'draft' ? 'Rascunhos' : s === 'active' ? 'Ativos' : 'Inativos'}
                        </a>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="border border-paper-deep bg-cream overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13px] whitespace-nowrap min-w-[800px]">
                        <thead className="border-b border-paper-deep bg-paper-warm/50">
                            <tr>
                                <th className="px-5 py-3 font-semibold text-ink">Produto</th>
                                <th className="px-5 py-3 font-semibold text-ink">Preço</th>
                                <th className="px-5 py-3 font-semibold text-ink">Estoque</th>
                                <th className="px-5 py-3 font-semibold text-ink">Status</th>
                                <th className="px-5 py-3 font-semibold text-ink">Destaque</th>
                                <th className="px-5 py-3 font-semibold text-ink text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-paper-deep">
                            {result.items.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center text-ink-muted/50">
                                        Nenhum produto encontrado. Sincronize produtos para vê-los aqui.
                                    </td>
                                </tr>
                            ) : (
                                result.items.map((product) => (
                                    <tr key={product.id} className="tbl-row group">
                                        <td className="px-5 py-3">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="h-10 w-10 flex-shrink-0 bg-paper-warm border border-paper-deep overflow-hidden">
                                                    {product.thumbnailUrl && <img src={product.thumbnailUrl} alt="" className="h-full w-full object-cover" />}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="font-semibold text-ink max-w-[250px] truncate" title={product.title}>
                                                        {product.title}
                                                    </div>
                                                    <div className="text-[10px] uppercase tracking-wider text-ink-muted/40 mt-0.5 font-[family-name:var(--font-mono)]">
                                                        {product.source} • {product.sourceProductId}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3">
                                            <div className="font-[family-name:var(--font-mono)] text-[13px] text-ink">
                                                R$ {Number(product.currentPrice).toFixed(2).replace('.', ',')}
                                            </div>
                                            {product.originalPrice && Number(product.currentPrice) < Number(product.originalPrice) && (
                                                <div className="text-[11px] text-ink-muted/40 line-through">
                                                    R$ {Number(product.originalPrice).toFixed(2).replace('.', ',')}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-5 py-3">
                                            {product.isAvailable ? (
                                                <span className="font-[family-name:var(--font-mono)] text-accent-text">{product.stockQuantity} un</span>
                                            ) : (
                                                <span className="font-[family-name:var(--font-mono)] text-error">Esgotado</span>
                                            )}
                                        </td>
                                        <td className="px-5 py-3">
                                            <span className={`badge ${product.status === 'active' ? 'bg-success-bg text-success' :
                                                product.status === 'draft' ? 'bg-warning-bg text-warning' :
                                                    'bg-paper-warm text-ink-muted/50'
                                                }`}>
                                                {product.status === 'active' ? 'Ativo' : product.status === 'draft' ? 'Rascunho' : 'Inativo'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3">
                                            {product.isFeatured ? (
                                                <span className="text-accent text-lg" title="Produto em destaque">★</span>
                                            ) : (
                                                <span className="text-paper-dark text-lg" title="Não destacado">☆</span>
                                            )}
                                        </td>
                                        <td className="px-5 py-3 text-right">
                                            <button className="text-[11px] font-bold uppercase tracking-wider text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                                                Editar
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="bg-paper-warm/30 border-t border-paper-deep px-5 py-3 flex items-center justify-between">
                    <div className="text-[12px] text-ink-muted">
                        Pág <span className="font-[family-name:var(--font-mono)]">{result.page}</span> de <span className="font-[family-name:var(--font-mono)]">{result.totalPages || 1}</span> ({result.total} total)
                    </div>
                    <div className="flex gap-2">
                        {result.page > 1 && (
                            <a
                                href={`/produtos?page=${result.page - 1}${status ? `&status=${status}` : ''}${search ? `&search=${search}` : ''}`}
                                className="px-3 py-1.5 border border-paper-deep bg-cream text-[11px] font-semibold uppercase tracking-[0.06em] text-ink hover:bg-paper-warm transition-colors"
                            >
                                Anterior
                            </a>
                        )}
                        {result.page < result.totalPages && (
                            <a
                                href={`/produtos?page=${result.page + 1}${status ? `&status=${status}` : ''}${search ? `&search=${search}` : ''}`}
                                className="px-3 py-1.5 border border-paper-deep bg-cream text-[11px] font-semibold uppercase tracking-[0.06em] text-ink hover:bg-paper-warm transition-colors"
                            >
                                Próxima
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

