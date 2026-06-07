import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(req: NextRequest) {
    try {
        const { email, source } = await req.json()

        if (!email || typeof email !== 'string') {
            return NextResponse.json(
                { error: 'Valid email required' },
                { status: 400 }
            )
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            )
        }

        const { error } = await supabase
            .from('waitlist')
            .insert({
                email: email.toLowerCase().trim(),
                source: source || 'direct'
            })

        if (error) {
            // Unique constraint = already signed up
            if (error.code === '23505') {
                return NextResponse.json(
                    { message: 'already_registered' },
                    { status: 200 }
                )
            }
            throw error
        }

        return NextResponse.json(
            { message: 'success' },
            { status: 200 }
        )

    } catch (err) {
        console.error('Waitlist error:', err)
        return NextResponse.json(
            { error: 'Something went wrong' },
            { status: 500 }
        )
    }
}