'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const displayName = formData.get('displayName') as string
  const avatarUrl = formData.get('avatarUrl') as string

  const { error } = await supabase
    .from('profiles')
    .update({
      display_name: displayName || null,
      avatar_url: avatarUrl || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) {
    return { error: 'Failed to update profile' }
  }

  revalidatePath('/dashboard', 'layout')
  return { success: true }
}

export async function updateSocialConnections(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const twitter_handle = formData.get('twitter_handle') as string
  const linkedin_url = formData.get('linkedin_url') as string
  const github_handle = formData.get('github_handle') as string
  const discord_handle = formData.get('discord_handle') as string
  const telegram_handle = formData.get('telegram_handle') as string
  const wallet_address = formData.get('wallet_address') as string

  const { error } = await supabase
    .from('profiles')
    .update({
      twitter_handle: twitter_handle || null,
      linkedin_url: linkedin_url || null,
      github_handle: github_handle || null,
      discord_handle: discord_handle || null,
      telegram_handle: telegram_handle || null,
      wallet_address: wallet_address || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) {
    return { error: 'Failed to update social connections' }
  }

  // Check if user should get Social Butterfly badge
  const allConnected = twitter_handle && linkedin_url && github_handle && discord_handle && telegram_handle && wallet_address
  
  if (allConnected) {
    // Get the Social Butterfly badge
    const { data: badge } = await supabase
      .from('badges')
      .select('id')
      .eq('name', 'Social Butterfly')
      .single()

    if (badge) {
      // Check if user already has the badge
      const { data: existingBadge } = await supabase
        .from('user_badges')
        .select('id')
        .eq('user_id', user.id)
        .eq('badge_id', badge.id)
        .single()

      if (!existingBadge) {
        // Award the badge
        await supabase
          .from('user_badges')
          .insert({
            user_id: user.id,
            badge_id: badge.id,
          })
      }
    }
  }

  revalidatePath('/dashboard', 'layout')
  return { success: true }
}

export async function completeOnboarding() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      onboarding_completed: true,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) {
    return { error: 'Failed to complete onboarding' }
  }

  // Award Early Adopter badge
  const { data: badge } = await supabase
    .from('badges')
    .select('id')
    .eq('name', 'Early Adopter')
    .single()

  if (badge) {
    await supabase
      .from('user_badges')
      .insert({
        user_id: user.id,
        badge_id: badge.id,
      })
      .single()
  }

  revalidatePath('/dashboard', 'layout')
  return { success: true }
}
