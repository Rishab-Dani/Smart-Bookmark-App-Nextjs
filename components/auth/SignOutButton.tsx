"use client"
import { createClient } from "@/lib/supabase/client"
import { NeonButton } from "@/components/ui/NeonButton"
import { LogOut } from "lucide-react"

export function SignOutButton() {
    const handleSignOut = async () => {
        const supabase = createClient()
        await supabase.auth.signOut()
        window.location.href = "/"
    }

    return (
        <NeonButton variant="ghost" onClick={handleSignOut} className="gap-2 text-sm px-4">
            <LogOut className="w-4 h-4" />
            Sign Out
        </NeonButton>
    )
}
