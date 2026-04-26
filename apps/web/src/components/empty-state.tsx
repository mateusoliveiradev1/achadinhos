import { SearchX } from 'lucide-react'

interface EmptyStateProps {
    title?: string
    description?: string
    actionLabel?: string
    actionHref?: string
}

export function EmptyState({
    title = 'Nenhum achado por aqui',
    description = 'Não encontramos produtos que correspondam à sua busca no momento.',
    actionLabel = 'Limpar filtros',
    actionHref = '/'
}: EmptyStateProps) {
    return (
        <div className="surface p-12 sm:p-24 text-center rounded-[var(--radius-xl)] flex flex-col items-center justify-center anim-fade">
            <div className="relative mb-8 group">
                {/* Background glowing orb */}
                <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-150 transition-transform duration-700 group-hover:scale-110" />

                {/* Dashed circle container */}
                <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-full border border-dashed border-border flex items-center justify-center bg-bg-card shadow-2xl">
                    <SearchX className="h-10 w-10 sm:h-12 sm:w-12 text-text-dim group-hover:text-accent transition-colors duration-500" strokeWidth={1} />

                    {/* Floating decorative elements */}
                    <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-border animate-[float_3s_ease-in-out_infinite]" />
                    <div className="absolute top-1/2 -left-3 h-2 w-2 rounded-full bg-accent/50 animate-[pulse_2s_ease-in-out_infinite]" />
                    <div className="absolute -bottom-1 right-4 h-3 w-3 rounded-full bg-text-dim/30 animate-[float_4s_ease-in-out_infinite]" />
                </div>
            </div>

            <h3 className="section-title text-2xl sm:text-3xl mb-3 tracking-tight">{title}</h3>
            <p className="text-[15px] text-text-muted max-w-md mx-auto mb-8 leading-relaxed">
                {description}
            </p>

            {actionHref && (
                <a href={actionHref} className="btn-ghost">
                    {actionLabel}
                </a>
            )}
        </div>
    )
}
