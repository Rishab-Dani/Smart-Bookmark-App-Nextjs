"use client"
import { GlassCard } from "@/components/ui/GlassCard"
import { NeonButton } from "@/components/ui/NeonButton"
import { AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

function ErrorContent() {
    const searchParams = useSearchParams()
    const [error, setError] = useState<string | null>(searchParams.get("error"))

    useEffect(() => {
        // Also check hash for error params (some providers/flows return errors in hash)
        if (!error && window.location.hash) {
            const hashParams = new URLSearchParams(window.location.hash.substring(1))
            const hashError = hashParams.get("error")
            if (hashError) setError(hashError)
        }
    }, [error])

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-background to-background -z-10" />

            <GlassCard className="p-8 md:p-12 flex flex-col items-center gap-6 max-w-md w-full text-center border-red-500/20">
                <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-2">
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-white">
                        Authentication Error
                    </h1>
                    <p className="text-gray-400 text-sm">
                        {error === "access_denied"
                            ? "You cancelled the sign-in process."
                            : "There was an issue signing you in. Please try again."}
                    </p>
                </div>

                <Link href="/" className="w-full">
                    <NeonButton variant="ghost" className="w-full">
                        Return Home
                    </NeonButton>
                </Link>
            </GlassCard>
        </div>
    )
}

export default function AuthErrorPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ErrorContent />
        </Suspense>
    )
}
