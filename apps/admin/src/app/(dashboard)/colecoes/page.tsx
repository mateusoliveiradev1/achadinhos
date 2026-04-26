// ─────────────────────────────────────────────────────────
// Admin Collections Page
// ─────────────────────────────────────────────────────────

import { createDb } from '@vitrio/db'
import { productCollections } from '@vitrio/db'
import { desc } from 'drizzle-orm'

const db = createDb(process.env.DATABASE_URL!)

export default async function AdminCollectionsPage() {
    const result = await db.query.productCollections.findMany({
        orderBy: [desc(productCollections.createdAt)],
    })

    return (
        <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-1">
                        Catálogo
                    </p>
                    <h1 className="font-[family-name:var(--font-display)] text-2xl text-ink sm:text-3xl">
                        Coleções
                    </h1>
                </div>
                <button className="btn-primary px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em]">
                    Nova Coleção
                </button>
            </div>

            {/* Table Card */}
            <div className="border border-paper-deep bg-cream overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13px] whitespace-nowrap min-w-[600px]">
                        <thead className="border-b border-paper-deep bg-paper-warm/50">
                            <tr>
                                <th className="px-5 py-3 font-semibold text-ink">Nome da Coleção</th>
                                <th className="px-5 py-3 font-semibold text-ink">Slug</th>
                                <th className="px-5 py-3 font-semibold text-ink">Status</th>
                                <th className="px-5 py-3 font-semibold text-ink text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-paper-deep">
                            {result.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-5 py-12 text-center">
                                        <p className="font-[family-name:var(--font-display)] text-lg text-ink-muted/30 italic mb-1">
                                            Vazio
                                        </p>
                                        <p className="text-[12px] text-ink-muted/40">
                                            Nenhuma coleção cadastrada.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                result.map((col) => (
                                    <tr key={col.id} className="tbl-row group">
                                        <td className="px-5 py-3 font-semibold text-ink">
                                            {col.name}
                                        </td>
                                        <td className="px-5 py-3 text-[12px] text-ink-muted/60 font-[family-name:var(--font-mono)]">
                                            /colecao/{col.slug}
                                        </td>
                                        <td className="px-5 py-3">
                                            <span className={`badge ${col.isActive
                                                    ? 'bg-success-bg text-success'
                                                    : 'bg-paper-warm text-ink-muted/50'
                                                }`}>
                                                {col.isActive ? 'Ativa' : 'Inativa'}
                                            </span>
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
            </div>
        </div>
    )
}
