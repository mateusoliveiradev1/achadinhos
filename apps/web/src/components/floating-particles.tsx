'use client'

import { useEffect, useRef } from 'react'

/**
 * Floating particles background — subtle ambient dots that drift
 * across the hero section for a premium, living feel.
 */
export function FloatingParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let animId: number
        let particles: Array<{
            x: number; y: number
            vx: number; vy: number
            size: number; opacity: number
            color: string
        }> = []

        const colors = [
            'rgba(245, 158, 11, ',  // amber
            'rgba(249, 115, 22, ',  // orange
            'rgba(234, 179, 8, ',   // yellow
            'rgba(255, 255, 255, ', // white
        ]

        function resize() {
            canvas!.width = canvas!.offsetWidth * window.devicePixelRatio
            canvas!.height = canvas!.offsetHeight * window.devicePixelRatio
            ctx!.scale(window.devicePixelRatio, window.devicePixelRatio)
        }

        function init() {
            resize()
            const w = canvas!.offsetWidth
            const h = canvas!.offsetHeight
            const count = Math.floor((w * h) / 18000) // density based on area
            particles = Array.from({ length: Math.min(count, 40) }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.2 - 0.1,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.4 + 0.1,
                color: colors[Math.floor(Math.random() * colors.length)]!,
            }))
        }

        function draw() {
            const w = canvas!.offsetWidth
            const h = canvas!.offsetHeight
            ctx!.clearRect(0, 0, w, h)

            particles.forEach(p => {
                p.x += p.vx
                p.y += p.vy

                // Wrap around
                if (p.x < -10) p.x = w + 10
                if (p.x > w + 10) p.x = -10
                if (p.y < -10) p.y = h + 10
                if (p.y > h + 10) p.y = -10

                // Gentle opacity pulse
                p.opacity += (Math.random() - 0.5) * 0.01
                p.opacity = Math.max(0.05, Math.min(0.5, p.opacity))

                ctx!.beginPath()
                ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx!.fillStyle = p.color + p.opacity + ')'
                ctx!.fill()
            })

            animId = requestAnimationFrame(draw)
        }

        init()
        draw()
        window.addEventListener('resize', init)

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', init)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            style={{ opacity: 0.7 }}
        />
    )
}
