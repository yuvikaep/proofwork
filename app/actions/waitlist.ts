'use server'

import { createClient } from '@/lib/supabase/server'

export async function joinWaitlist(formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const country = formData.get('country') as string | null
  const contact = formData.get('contact') as string | null
  const referral = formData.get('referral') as string | null

  if (!name || !email) {
    return { error: 'Name and email are required' }
  }

  // Check if email already exists
  const { data: existing } = await supabase
    .from('waitlist')
    .select('id, position')
    .eq('email', email)
    .single()

  if (existing) {
    return { error: 'This email is already on the waitlist', position: existing.position }
  }

  // Get current waitlist count for position
  const { count } = await supabase
    .from('waitlist')
    .select('*', { count: 'exact', head: true })

  const position = (count || 0) + 1

  // Insert into waitlist
  const { error } = await supabase
    .from('waitlist')
    .insert({
      name,
      email,
      country: country || null,
      contact_method: contact || null,
      referral_code: referral || null,
      position,
      status: 'pending'
    })

  if (error) {
    console.error('Waitlist insert error:', error)
    return { error: 'Failed to join waitlist. Please try again.' }
  }

  return { success: true, position }
}

export async function checkWaitlistStatus(email: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('waitlist')
    .select('*')
    .eq('email', email)
    .single()

  if (error || !data) {
    return { error: 'Email not found in waitlist' }
  }

  return { 
    status: data.status,
    position: data.position,
    inviteCode: data.invite_code
  }
}
