// ─────────────────────────────────────────────────────────
// Admin Sync Jobs Page
// ─────────────────────────────────────────────────────────

import { createDb } from '@vitrio/db'
import { syncJobs } from '@vitrio/db'
import { desc } from 'drizzle-orm'
import { validateServerEnv } from '@vitrio/config'
import { SyncButtons } from './SyncButtons'

export default async function AdminSyncPage() {
    const env = validateServerEnv(process.env as Record<string, string>)
    const db = createDb(env.DATABASE_URL)

    const result = await db.select({
        id: syncJobs.id,
        marketplace: syncJobs.marketplace,
        status: syncJobs.status,
        totalItems: syncJobs.totalItems,
        processedItems: syncJobs.processedItems,
        failedItems: syncJobs.failedItems,
        startedAt: syncJobs.startedAt,
        completedAt: syncJobs.completedAt,
        createdAt: syncJobs.createdAt,
    })
        .from(syncJobs)
        .orderBy(desc(syncJobs.createdAt))
        .limit(50)

    return (
        <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-1">
                        Sistema
                    </p>
                    <h1 className="font-[family-name:var(--font-display)] text-2xl text-ink sm:text-3xl">
                        Sincronização
                    </h1>
                </div>
                <SyncButtons />
            </div>

            {/* Table Card */}
            <div className="border border-paper-deep bg-cream overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13px] whitespace-nowrap min-w-[700px]">
                        <thead className="border-b border-paper-deep bg-paper-warm/50">
                            <tr>
                                <th className="px-5 py-3 font-semibold text-ink">Data</th>
                                <th className="px-5 py-3 font-semibold text-ink">Origem</th>
                                <th className="px-5 py-3 font-semibold text-ink">Status</th>
                                <th className="px-5 py-3 font-semibold text-ink text-right">Lidos</th>
                                <th className="px-5 py-3 font-semibold text-ink text-right">Novos</th>
                                <th className="px-5 py-3 font-semibold text-ink text-right">Falhas</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-paper-deep">
                            {result.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center">
                                        <p className="font-[family-name:var(--font-display)] text-lg text-ink-muted/30 italic mb-1">
                                            Vazio
                                        </p>
                                        <p className="text-[12px] text-ink-muted/40">
                                            Nenhuma rotina executada ainda.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                result.map((job) => (
                                    <tr key={job.id} className="tbl-row group">
                                        <td className="px-5 py-3 font-semibold text-ink font-[family-name:var(--font-mono)] text-[12px]">
                                            {new Date(job.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td className="px-5 py-3 text-[12px] text-accent uppercase tracking-wider font-bold">
                                            {job.marketplace}
                                        </td>
                                        <td className="px-5 py-3">
                                            <span className={`badge ${job.status === 'completed' ? 'bg-success-bg text-success' :
                                                job.status === 'running' ? 'bg-paper-warm text-ink' :
                                                    job.status === 'failed' ? 'bg-error-bg text-error' :
                                                        'bg-warning-bg text-warning'
                                                }`}>
                                                {job.status === 'completed' ? 'Concluído' :
                                                    job.status === 'running' ? 'Executando' :
                                                        job.status === 'failed' ? 'Erro' : 'Pendente'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3 text-right text-ink-muted font-[family-name:var(--font-mono)]">
                                            {job.processedItems} / {job.totalItems}
                                        </td>
                                        <td className="px-5 py-3 text-right text-success font-bold font-[family-name:var(--font-mono)]">
                                            {job.processedItems - job.failedItems}
                                        </td>
                                        <td className="px-5 py-3 text-right text-error font-bold font-[family-name:var(--font-mono)]">
                                            {job.failedItems}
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
