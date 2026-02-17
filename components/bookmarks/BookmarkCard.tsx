"use client"
import { GlassCard } from "@/components/ui/GlassCard"
import { Trash2, ExternalLink } from "lucide-react"
import { Database } from "@/types/supabase"

type Bookmark = Database["public"]["Tables"]["bookmarks"]["Row"]

interface BookmarkCardProps {
    bookmark: Bookmark
    onDelete: (id: string) => void
}

export function BookmarkCard({ bookmark, onDelete }: BookmarkCardProps) {
    return (
        <GlassCard
            className="p-5 flex flex-col gap-4 group h-full justify-between"
            hoverEffect={true}
            whileHover={{ y: -5, boxShadow: "0 10px 40px -10px rgba(168, 85, 247, 0.2)", borderColor: "rgba(168, 85, 247, 0.4)" }}
        >
            <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-neon-purple transition-colors truncate w-full leading-tight">
                        {bookmark.title}
                    </h3>
                </div>
                <p className="text-gray-400 text-xs truncate font-mono opacity-60 bg-white/5 p-1.5 rounded-md">
                    {bookmark.url}
                </p>
            </div>

            <div className="flex justify-between items-center mt-2 pt-3 border-t border-glass-border">
                <a
                    href={bookmark.url.startsWith('http') ? bookmark.url : `https://${bookmark.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-blue hover:text-white flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Visit
                </a>
                <button
                    onClick={() => onDelete(bookmark.id)}
                    className="text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all p-2 rounded-lg"
                    aria-label="Delete bookmark"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </GlassCard>
    )
}
