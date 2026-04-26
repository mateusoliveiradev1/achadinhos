export function ProductSkeleton() {
    return (
        <article className="relative bg-bg-card border border-border rounded-xl overflow-hidden aspect-[3/4]">
            {/* Image Skeleton */}
            <div className="absolute inset-x-0 top-0 h-[60%] bg-bg-surface overflow-hidden">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            </div>

            {/* Body Skeleton */}
            <div className="absolute inset-x-0 bottom-0 h-[40%] p-4 pt-5 flex flex-col justify-end">
                <div className="h-3 w-16 bg-bg-surface rounded mb-2 overflow-hidden relative">
                    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>
                <div className="h-4 w-full bg-bg-surface rounded mb-1.5 overflow-hidden relative">
                    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>
                <div className="h-4 w-2/3 bg-bg-surface rounded mb-auto overflow-hidden relative">
                    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>

                {/* Price block */}
                <div className="flex items-end justify-between mt-4">
                    <div className="space-y-1">
                        <div className="h-2 w-12 bg-bg-surface rounded" />
                        <div className="h-5 w-20 bg-bg-surface rounded overflow-hidden relative">
                            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                        </div>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-bg-surface overflow-hidden relative">
                        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                    </div>
                </div>
            </div>
        </article>
    )
}
