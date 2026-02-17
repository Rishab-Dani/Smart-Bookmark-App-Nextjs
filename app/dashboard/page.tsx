import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AddBookmarkForm } from "@/components/bookmarks/AddBookmarkForm"
import { BookmarkList } from "@/components/bookmarks/BookmarkList"
import { NeonButton } from "@/components/ui/NeonButton"
import { LogOut } from "lucide-react"
import { SignOutButton } from "@/components/auth/SignOutButton"

export default async function Dashboard() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect("/")
    }

    const { data: bookmarks } = await supabase
        .from("bookmarks")
        .select("*")
        .order("created_at", { ascending: false })

    return (
        <div className="w-full max-w-7xl mx-auto p-6 md:p-12 min-h-screen">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-neon-purple text-glow">
                            My Universe
                        </span>
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base font-light tracking-wide">
                        Welcome back to your digital space, <span className="text-white font-medium">{user.email}</span>
                    </p>
                </div>
                <SignOutButton />
            </header>

            <main className="space-y-16">
                <section className="max-w-xl mx-auto relative z-10">
                    <AddBookmarkForm userId={user.id} />
                </section>

                <section className="relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none -z-10" />
                    <BookmarkList initialBookmarks={bookmarks || []} userId={user.id} />
                </section>
            </main>
        </div>
    )
}
