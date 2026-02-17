"use client"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode
    className?: string
    hoverEffect?: boolean
}

export function GlassCard({ children, className, hoverEffect = true, ...props }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverEffect ? {
                y: -5,
                boxShadow: "0 10px 40px -10px rgba(168, 85, 247, 0.2)",
                borderColor: "rgba(168, 85, 247, 0.3)"
            } : {}}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn(
                "relative overflow-hidden rounded-2xl border border-glass-border bg-glass-bg backdrop-blur-xl",
                "shadow-[0_4px_30px_rgba(0,0,0,0.3)]",
                "transition-colors duration-300",
                className
            )}
            {...props}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            <div className="absolute -inset-[50px] opacity-20 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent rotate-45 pointer-events-none" />
            <div className="relative z-10">{children}</div>
        </motion.div>
    )
}
