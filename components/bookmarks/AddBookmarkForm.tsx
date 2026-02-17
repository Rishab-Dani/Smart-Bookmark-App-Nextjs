"use client"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { GlassCard } from "@/components/ui/GlassCard"
import { FloatingInput } from "@/components/ui/FloatingInput"
import { NeonButton } from "@/components/ui/NeonButton"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"

export function AddBookmarkForm({ userId }: { userId: string }) {
    const [title, setTitle] = useState("")
    const [url, setUrl] = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!title || !url) return

        setLoading(true)
        const supabase = createClient()

        const { error } = await supabase.from("bookmarks").insert({
            title,
            url,
            user_id: userId
        })

        if (!error) {
            setTitle("")
            setUrl("")
            router.refresh()
        }

        setLoading(false)
    }

    return (
        <GlassCard className="p-6 mb-12 border-purple-500/20 shadow-[0_0_50px_-10px_rgba(168,85,247,0.15)]">
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-1 w-full">
                    <FloatingInput
                        label="Bookmark Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="bg-transparent"
                    />
                </div>
                <div className="flex-1 w-full">
                    <FloatingInput
                        label="URL (https://...)"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                        type="url"
                        className="bg-transparent"
                    />
                </div>
                <NeonButton type="submit" disabled={loading} className="w-full md:w-auto h-[54px] min-w-[120px]">
                    <Plus className="w-5 h-5" />
                    {loading ? "..." : "Add"}
                </NeonButton>
            </form>
        </GlassCard>
    )
}
