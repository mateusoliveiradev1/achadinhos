'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export function SortSelect({ defaultSort }: { defaultSort: string }) {
    const router = useRouter()
    const searchParams = useSearchParams()

    const onSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newSort = e.target.value
        const params = new URLSearchParams(searchParams.toString())
        params.set('sort', newSort)
        router.push(`?${params.toString()}`)
    }

    return (
        <select
            defaultValue={defaultSort}
            onChange={onSortChange}
            className="h-10 rounded-[var(--radius-pill)] border border-border bg-bg-input px-5 text-[12px] font-semibold text-text-secondary
                       focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/10 transition-all appearance-none cursor-pointer"
        >
            <option value="relevance">Relevância</option>
            <option value="price_asc">Menor preço</option>
            <option value="price_desc">Maior preço</option>
            <option value="discount">Maior desconto</option>
            <option value="newest">Mais recentes</option>
        </select>
    )
}
