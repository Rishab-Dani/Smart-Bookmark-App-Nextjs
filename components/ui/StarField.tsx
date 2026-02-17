"use client"
import { useEffect, useRef } from "react"

export function StarField() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        let animationFrameId: number
        let stars: { x: number; y: number; size: number; speed: number; opacity: number; color: string }[] = []

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            stars = Array.from({ length: 150 }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 0.2 + 0.05,
                opacity: Math.random() * 0.5 + 0.2,
                color: ["#ffffff", "#a855f7", "#3b82f6"][Math.floor(Math.random() * 3)] // White, Purple, Blue
            }))
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            stars.forEach((star) => {
                ctx.fillStyle = star.color
                ctx.beginPath()
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
                ctx.fill()
                // Add a subtle glow
                ctx.shadowBlur = star.size * 2
                ctx.shadowColor = star.color

                star.y -= star.speed
                if (star.y < -5) {
                    star.y = canvas.height + 5
                    star.x = Math.random() * canvas.width
                }
            })

            animationFrameId = requestAnimationFrame(draw)
        }

        resize()
        window.addEventListener("resize", resize)
        draw()

        return () => {
            window.removeEventListener("resize", resize)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none -z-50 bg-transparent"
        />
    )
}
