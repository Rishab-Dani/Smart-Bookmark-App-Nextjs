import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { GlassCard } from "@/components/ui/GlassCard"
import { LoginButton } from "@/components/auth/LoginButton"

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-background to-background -z-10" />

      <GlassCard className="p-12 flex flex-col items-center gap-10 max-w-lg w-full text-center border-glass-border/50 shadow-2xl relative">
        <div className="absolute -top-20 inset-x-0 mx-auto w-40 h-40 bg-neon-purple/20 rounded-full blur-[80px] -z-10 pointer-events-none" />

        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-purple-200 to-neon-purple text-glow animate-float">
            Smart Bookmark
          </h1>
          <p className="text-gray-400 text-lg font-light tracking-wide max-w-sm mx-auto">
            Defy gravity. Organize your web in <span className="text-neon-blue font-medium">hyperspace</span>.
          </p>
        </div>

        <div className="w-full flex justify-center">
          <LoginButton />
        </div>

        <div className="flex justify-center items-center gap-4 text-xs text-gray-500 font-mono uppercase tracking-widest opacity-80 mt-4 w-full">
          <span>Secure</span>
          <span className="text-purple-500">•</span>
          <span>Fast</span>
          <span className="text-purple-500">•</span>
          <span>Infinite</span>
        </div>
      </GlassCard>
    </div>
  )
}
