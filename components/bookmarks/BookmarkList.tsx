"use client"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { BookmarkCard } from "./BookmarkCard"
import { Database } from "@/types/supabase"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"

type Bookmark = Database["public"]["Tables"]["bookmarks"]["Row"]

export function BookmarkList({ initialBookmarks, userId }: { initialBookmarks: Bookmark[], userId: string }) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const supabase = createClient()
    const router = useRouter()

    useEffect(() => {
        setBookmarks(initialBookmarks)
    }, [initialBookmarks])

    useEffect(() => {
        // Realtime subscription filters by user_id to avoid receiving other users' events if RLS allows it but we want to be explicit
        // Note: RLS on the server should prevent selecting/receiving others, but 'filter' param is good optimization.
        const channel = supabase
            .channel('realtime bookmarks')
            .on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'bookmarks',
                filter: `user_id=eq.${userId}`
            }, (payload) => {
                if (payload.eventType === 'INSERT') {
                    const newBookmark = payload.new as Bookmark
                    setBookmarks((prev) => {
                        if (prev.some(b => b.id === newBookmark.id)) return prev
                        return [newBookmark, ...prev]
                    })
                    router.refresh()
                } else if (payload.eventType === 'DELETE') {
                    setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
                    router.refresh()
                }
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, userId, router])

    const handleDelete = async (id: string) => {
        // Optimistic update: Remove immediately from UI
        setBookmarks((prev) => prev.filter((b) => b.id !== id))

        try {
            await supabase.from("bookmarks").delete().eq("id", id)
            router.refresh()
        } catch (error) {
            console.error("Failed to delete bookmark:", error)
            // Rollback if needed, but for now we assume success or reload will fix it
        }
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            <AnimatePresence mode="popLayout">
                {bookmarks.length > 0 ? (
                    bookmarks.map((bookmark) => (
                        <motion.div
                            key={bookmark.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        >
                            <BookmarkCard
                                bookmark={bookmark}
                                onDelete={handleDelete}
                            />
                        </motion.div>
                    ))
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="col-span-full py-20 text-center"
                    >
                        <div className="text-gray-500 text-lg">No bookmarks found.</div>
                        <div className="text-gray-600 text-sm mt-2">Add your first bookmark above to get started.</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
