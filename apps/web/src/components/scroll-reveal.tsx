'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * ScrollReveal — IntersectionObserver that adds .revealed to .reveal elements
 * when they enter the viewport. Supports staggered grids via .reveal-stagger.
 * Mount this once in the root layout.
 */
export function ScrollReveal() {
    const pathname = usePathname()

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed')
                        observer.unobserve(entry.target) // animate once only
                    }
                })
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        )

        const observeElements = () => {
            document.querySelectorAll('.reveal:not(.revealed), .reveal-stagger:not(.revealed)').forEach((el) => {
                observer.observe(el)
            })
        }

        // Run immediately
        observeElements()

        // And watch for DOM changes (React streaming, client navigation, hydration)
        const mutationObserver = new MutationObserver(() => {
            observeElements()
        })

        mutationObserver.observe(document.body, { childList: true, subtree: true })

        return () => {
            observer.disconnect()
            mutationObserver.disconnect()
        }
    }, [pathname])

    return null
}
