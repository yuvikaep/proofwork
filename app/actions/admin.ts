'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { TaskCategory, TaskDifficulty, ProofType } from '@/lib/types'

async function verifyAdmin() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Not authenticated', supabase: null, user: null }
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single()

  if (!profile?.is_admin) {
    return { error: 'Not authorized', supabase: null, user: null }
  }

  return { error: null, supabase, user }
}

export async function reviewSubmission(
  submissionId: string,
  action: 'approve' | 'reject',
  rejectionReason?: string
) {
  const { error: authError, supabase, user } = await verifyAdmin()
  if (authError || !supabase || !user) {
    return { error: authError || 'Authentication failed' }
  }

  // Get the submission
  const { data: submission, error: fetchError } = await supabase
    .from('user_tasks')
    .select('*, task:tasks(*)')
    .eq('id', submissionId)
    .single()

  if (fetchError || !submission) {
    return { error: 'Submission not found' }
  }

  if (submission.status !== 'submitted') {
    return { error: 'Submission is not pending review' }
  }

  if (action === 'approve') {
    // Update the user task
    const { error: updateError } = await supabase
      .from('user_tasks')
      .update({
        status: 'approved',
        reviewer_id: user.id,
        xp_earned: submission.task.xp_reward,
        reviewed_at: new Date().toISOString(),
      })
      .eq('id', submissionId)

    if (updateError) {
      return { error: 'Failed to approve submission' }
    }

    // Award XP to the user
    const { error: xpError } = await supabase.from('xp_transactions').insert({
      user_id: submission.user_id,
      source_type: 'task',
      source_id: submissionId,
      amount: submission.task.xp_reward,
      transaction_type: 'credit',
      description: `Completed task: ${submission.task.title}`,
    })

    if (xpError) {
      console.error('Failed to create XP transaction:', xpError)
    }

    // Update user's total XP
    const { data: profile } = await supabase
      .from('profiles')
      .select('total_xp')
      .eq('id', submission.user_id)
      .single()

    if (profile) {
      const newTotalXp = (profile.total_xp || 0) + submission.task.xp_reward
      const newLevel = Math.max(1, Math.floor(Math.sqrt(newTotalXp / 100)) + 1)

      await supabase
        .from('profiles')
        .update({
          total_xp: newTotalXp,
          level: newLevel,
          updated_at: new Date().toISOString(),
        })
        .eq('id', submission.user_id)
    }
  } else {
    // Reject the submission
    const { error: updateError } = await supabase
      .from('user_tasks')
      .update({
        status: 'rejected',
        reviewer_id: user.id,
        rejection_reason: rejectionReason,
        reviewed_at: new Date().toISOString(),
      })
      .eq('id', submissionId)

    if (updateError) {
      return { error: 'Failed to reject submission' }
    }
  }

  revalidatePath('/admin')
  revalidatePath('/my-tasks')
  revalidatePath('/leaderboard')
  return { success: true }
}

interface CreateTaskData {
  title: string
  description: string
  category: TaskCategory
  difficulty: TaskDifficulty
  xp_reward: number
  proof_type: ProofType
  instructions: string
  is_repeatable: boolean
  cooldown_hours: number
}

export async function createTask(data: CreateTaskData) {
  const { error: authError, supabase, user } = await verifyAdmin()
  if (authError || !supabase || !user) {
    return { error: authError || 'Authentication failed' }
  }

  const { error: insertError } = await supabase.from('tasks').insert({
    ...data,
    created_by: user.id,
    is_active: true,
  })

  if (insertError) {
    return { error: 'Failed to create task' }
  }

  revalidatePath('/admin')
  revalidatePath('/')
  return { success: true }
}

export async function updateTask(taskId: string, data: Partial<CreateTaskData>) {
  const { error: authError, supabase } = await verifyAdmin()
  if (authError || !supabase) {
    return { error: authError || 'Authentication failed' }
  }

  const { error: updateError } = await supabase
    .from('tasks')
    .update({
      ...data,
      updated_at: new Date().toISOString(),
    })
    .eq('id', taskId)

  if (updateError) {
    return { error: 'Failed to update task' }
  }

  revalidatePath('/admin')
  revalidatePath('/')
  return { success: true }
}

export async function toggleTaskActive(taskId: string, isActive: boolean) {
  const { error: authError, supabase } = await verifyAdmin()
  if (authError || !supabase) {
    return { error: authError || 'Authentication failed' }
  }

  const { error: updateError } = await supabase
    .from('tasks')
    .update({
      is_active: isActive,
      updated_at: new Date().toISOString(),
    })
    .eq('id', taskId)

  if (updateError) {
    return { error: 'Failed to toggle task status' }
  }

  revalidatePath('/admin')
  revalidatePath('/')
  return { success: true }
}
