"use client"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { ComponentProps, ReactNode } from "react"

interface NeonButtonProps extends Omit<ComponentProps<typeof motion.button>, "children"> {
    variant?: "primary" | "danger" | "ghost"
    children: ReactNode
}

export function NeonButton({ children, className, variant = "primary", ...props }: NeonButtonProps) {
    const variants = {
        primary: "border-neon-purple/50 bg-neon-purple/10 text-purple-100 hover:bg-neon-purple/20 hover:border-purple-400 hover:text-white shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]",
        danger: "border-red-500/50 bg-red-500/10 text-red-100 hover:bg-red-500/20 hover:border-red-400 hover:text-white shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.6)]",
        ghost: "border-transparent bg-transparent text-gray-400 hover:text-white hover:bg-white/5"
    }

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative px-6 py-3 rounded-xl border font-medium transition-all duration-300 flex items-center justify-center gap-2",
                "backdrop-blur-sm",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
            {variant === 'primary' && (
                <div className="absolute inset-0 rounded-xl bg-neon-purple/5 blur-xl -z-10 group-hover:bg-neon-purple/10 transition-all" />
            )}
        </motion.button>
    )
}
