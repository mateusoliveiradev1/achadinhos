'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * AnimatedCounter — Smoothly counts up from 0 to a target number.
 * Used in hero stats, trust bar, etc.
 */
export function AnimatedCounter({
    target,
    duration = 2000,
    prefix = '',
    suffix = '',
    className = '',
}: {
    target: number
    duration?: number
    prefix?: string
    suffix?: string
    className?: string
}) {
    const [count, setCount] = useState(0)
    const ref = useRef<HTMLSpanElement>(null)
    const hasAnimated = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry && entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true
                    const start = performance.now()

                    function tick(now: number) {
                        const elapsed = now - start
                        const progress = Math.min(elapsed / duration, 1)
                        // Ease-out cubic
                        const eased = 1 - Math.pow(1 - progress, 3)
                        setCount(Math.floor(eased * target))

                        if (progress < 1) {
                            requestAnimationFrame(tick)
                        } else {
                            setCount(target)
                        }
                    }

                    requestAnimationFrame(tick)
                }
            },
            { threshold: 0.3 }
        )

        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [target, duration])

    return (
        <span ref={ref} className={className}>
            {prefix}{count.toLocaleString('pt-BR')}{suffix}
        </span>
    )
}
