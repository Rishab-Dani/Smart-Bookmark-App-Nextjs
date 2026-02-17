"use client"
import { createClient } from "@/lib/supabase/client"
import { NeonButton } from "@/components/ui/NeonButton"
import { Chrome } from "lucide-react"

export function LoginButton() {
    const handleLogin = async () => {
        const supabase = createClient()
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        })
    }

    return (
        <NeonButton onClick={handleLogin} className="gap-3">
            <Chrome className="w-5 h-5" />
            Sign in with Google
        </NeonButton>
    )
}
