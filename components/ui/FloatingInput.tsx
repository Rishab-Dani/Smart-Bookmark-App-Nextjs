"use client"
import { cn } from "@/lib/utils"
import { forwardRef } from "react"

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string
}

export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
    ({ label, className, ...props }, ref) => {
        return (
            <div className="relative group w-full">
                <input
                    ref={ref}
                    {...props}
                    placeholder=" " // Required for peer-placeholder-shown to work
                    className={cn(
                        "peer block w-full rounded-xl border border-glass-border bg-glass-bg px-4 pt-5 pb-2 text-white placeholder-transparent",
                        "focus:border-neon-purple focus:outline-none focus:ring-1 focus:ring-neon-purple",
                        "transition-all duration-300",
                        className
                    )}
                />
                <label className="absolute left-4 top-1 text-xs text-gray-400 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-1 peer-focus:text-xs peer-focus:text-neon-purple pointer-events-none">
                    {label}
                </label>
            </div>
        )
    }
)
FloatingInput.displayName = "FloatingInput"
