'use client'

import { useState } from 'react'
import { triggerSyncAction, clearSyncHistoryAction } from './actions'
import { seedProductsAction } from './seed-action'
import { toast } from 'sonner'
import { Disc3, FolderSync, Trash2, Sparkles } from 'lucide-react'

const marketplaces = ['mercadolivre', 'amazon', 'shopee', 'magalu'] as const

type Marketplace = (typeof marketplaces)[number]

function isMarketplace(value: string): value is Marketplace {
    return marketplaces.includes(value as Marketplace)
}

export function SyncButtons() {
    const [isLoading, setIsLoading] = useState(false)
    const [isClearing, setIsClearing] = useState(false)
    const [isSeeding, setIsSeeding] = useState(false)
    const [query, setQuery] = useState('')
    const [marketplace, setMarketplace] = useState<Marketplace>('mercadolivre')

    const handleSync = async () => {
        if (!query.trim()) {
            toast.error('Digite um termo de busca!')
            return
        }
        setIsLoading(true)
        const toastId = toast.loading('Enfileirando job no QStash...')

        const res = await triggerSyncAction(marketplace, query)
        setIsLoading(false)

        if (!res.success) {
            toast.error(`Falha ao enfileirar job: ${res.error}`, { id: toastId })
        } else {
            toast.success(`Job #${res.jobId?.slice(0, 6)} iniciado com sucesso!`, { id: toastId })
            setQuery('')
        }
    }

    const handleSeed = async () => {
        setIsSeeding(true)
        const toastId = toast.loading('Importando produtos de demonstração...')

        const res = await seedProductsAction()
        setIsSeeding(false)

        if (!res.success) {
            toast.error(`Erro ao importar: ${res.error}`, { id: toastId })
        } else {
            toast.success(`${res.processed} produtos importados com sucesso!`, { id: toastId })
        }
    }

    const executeClear = async () => {
        setIsClearing(true)
        const toastId = toast.loading('Limpando histórico...')
        const res = await clearSyncHistoryAction()
        setIsClearing(false)
        if (!res.success) {
            toast.error(`Erro ao limpar: ${res.error}`, { id: toastId })
        } else {
            toast.success('Histórico apagado com sucesso!', { id: toastId })
        }
    }

    const handleClear = () => {
        toast('Limpar histórico?', {
            description: 'Todas as execuções anteriores serão apagadas.',
            action: {
                label: 'Confirmar',
                onClick: () => executeClear()
            },
            cancel: {
                label: 'Cancelar',
                onClick: () => { }
            }
        })
    }

    return (
        <div className="flex flex-wrap gap-2 items-center">
            <select
                value={marketplace}
                onChange={(e) => {
                    if (isMarketplace(e.target.value)) {
                        setMarketplace(e.target.value)
                    }
                }}
                className="border border-paper-deep bg-cream px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink outline-none cursor-pointer"
            >
                <option value="mercadolivre">Mercado Livre</option>
                <option value="amazon" disabled>Amazon (Em breve)</option>
                <option value="shopee" disabled>Shopee (Em breve)</option>
                <option value="magalu" disabled>Magalu (Em breve)</option>
            </select>

            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar (ex: iphone, ps5...)"
                className="border border-paper-deep bg-cream px-3 py-2 text-[12px] text-ink outline-none w-full sm:w-48 placeholder:text-ink-muted/40 transition-colors focus:border-accent"
                onKeyDown={(e) => e.key === 'Enter' && handleSync()}
            />

            <button
                onClick={handleClear}
                disabled={isClearing || isLoading || isSeeding}
                className="border border-error/20 bg-error-bg hover:bg-error/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-error transition-colors disabled:opacity-50 whitespace-nowrap flex items-center gap-1.5"
            >
                {isClearing ? <Disc3 className="w-3 h-3 animate-spin" /> : <Trash2 className="w-3 h-3" />}
                {isClearing ? 'Limpando...' : 'Limpar Histórico'}
            </button>

            <button
                onClick={handleSeed}
                disabled={isSeeding || isLoading}
                className="border border-accent/30 bg-accent/5 hover:bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-accent transition-colors disabled:opacity-50 whitespace-nowrap flex items-center gap-1.5"
            >
                {isSeeding ? <Disc3 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                {isSeeding ? 'Importando...' : 'Seed Demo'}
            </button>

            <button
                onClick={handleSync}
                disabled={isLoading || !query.trim() || isSeeding}
                className="btn-primary inline-flex items-center gap-1.5 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] disabled:opacity-50 whitespace-nowrap"
            >
                {isLoading ? <Disc3 className="w-3 h-3 animate-spin" /> : <FolderSync className="w-3 h-3" />}
                {isLoading ? 'Iniciando...' : '+ Novo Job'}
            </button>
        </div>
    )
}

