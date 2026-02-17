import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    // if "next" is in param, use it as the redirect URL
    const next = searchParams.get('next') ?? '/dashboard'

    const error = searchParams.get('error')
    const error_description = searchParams.get('error_description')

    if (code) {
        const supabase = await createClient()
        const { error: sessionError } = await supabase.auth.exchangeCodeForSession(code)
        if (!sessionError) {
            return NextResponse.redirect(`${origin}${next}`)
        }
    }

    // return the user to an error page with instructions
    const redirectUrl = new URL(`${origin}/auth/auth-code-error`)
    if (error) redirectUrl.searchParams.set('error', error)
    if (error_description) redirectUrl.searchParams.set('error_description', error_description)

    return NextResponse.redirect(redirectUrl)
}
