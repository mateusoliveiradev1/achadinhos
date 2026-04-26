'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { createCategoryAction } from './actions'

export function CreateCategoryForm() {
    const [isOpen, setIsOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        const formData = new FormData(e.currentTarget)
        const result = await createCategoryAction(formData)

        setIsLoading(false)

        if (result.success) {
            toast.success('Categoria criada com sucesso!')
            setIsOpen(false)
        } else {
            toast.error(result.error || 'Erro ao criar categoria')
        }
    }

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="btn-primary px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em]">
                Nova Categoria
            </button>
        )
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 backdrop-blur-sm p-4">
            <div className="bg-paper border border-paper-deep w-full max-w-sm shadow-2xl p-6">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink mb-4">
                    Nova Categoria
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                            Nome
                        </label>
                        <input
                            name="name"
                            type="text"
                            required
                            autoFocus
                            className="w-full bg-cream border border-paper-deep p-2 text-[13px] text-ink focus:outline-none focus:border-accent"
                        />
                    </div>

                    <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                            Descrição (Opcional)
                        </label>
                        <input
                            name="description"
                            type="text"
                            className="w-full bg-cream border border-paper-deep p-2 text-[13px] text-ink focus:outline-none focus:border-accent"
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-paper-deep">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-ink-muted hover:text-ink transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-primary px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] disabled:opacity-50"
                        >
                            {isLoading ? 'Salvando...' : 'Salvar'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
