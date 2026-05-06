import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { inviteCode } = await request.json()

    if (!inviteCode) {
      return NextResponse.json({ error: 'Invite code is required' }, { status: 400 })
    }

    const supabase = await createClient()

    // Check if invite code exists and is valid
    const { data: waitlist, error } = await supabase
      .from('waitlist')
      .select('*')
      .eq('invite_code', inviteCode)
      .eq('status', 'approved')
      .single()

    if (error || !waitlist) {
      return NextResponse.json({ error: 'Invalid or expired invite code' }, { status: 400 })
    }

    // Check if email is already registered
    const { data: existingUser } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', waitlist.email)
      .single()

    if (existingUser) {
      return NextResponse.json({ error: 'Account already exists for this invite' }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true, 
      email: waitlist.email,
      name: waitlist.name 
    })
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
