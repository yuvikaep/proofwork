'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function startTask(taskId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Not authenticated' }
  }

  // Check if task exists and is active
  const { data: task, error: taskError } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', taskId)
    .eq('is_active', true)
    .single()

  if (taskError || !task) {
    return { error: 'Task not found' }
  }

  // Check if user already has an in-progress or submitted task
  const { data: existingTask } = await supabase
    .from('user_tasks')
    .select('*')
    .eq('user_id', user.id)
    .eq('task_id', taskId)
    .in('status', ['in_progress', 'submitted'])
    .single()

  if (existingTask) {
    return { error: 'You already have this task in progress' }
  }

  // Check cooldown for repeatable tasks
  if (task.is_repeatable && task.cooldown_hours > 0) {
    const { data: lastCompleted } = await supabase
      .from('user_tasks')
      .select('*')
      .eq('user_id', user.id)
      .eq('task_id', taskId)
      .eq('status', 'approved')
      .order('reviewed_at', { ascending: false })
      .limit(1)
      .single()

    if (lastCompleted) {
      const cooldownEnd = new Date(lastCompleted.reviewed_at)
      cooldownEnd.setHours(cooldownEnd.getHours() + task.cooldown_hours)
      
      if (new Date() < cooldownEnd) {
        return { error: `Cooldown active. Try again after ${cooldownEnd.toLocaleString()}` }
      }
    }
  }

  // Create user task
  const { error: insertError } = await supabase.from('user_tasks').insert({
    user_id: user.id,
    task_id: taskId,
    status: 'in_progress',
    started_at: new Date().toISOString(),
  })

  if (insertError) {
    return { error: 'Failed to start task' }
  }

  revalidatePath('/tasks/[id]', 'page')
  revalidatePath('/')
  return { success: true }
}

export async function submitTask(userTaskId: string, proofData: string, proofUrl: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Not authenticated' }
  }

  // Verify the user task belongs to this user
  const { data: userTask, error: taskError } = await supabase
    .from('user_tasks')
    .select('*')
    .eq('id', userTaskId)
    .eq('user_id', user.id)
    .single()

  if (taskError || !userTask) {
    return { error: 'Task not found' }
  }

  if (userTask.status !== 'in_progress' && userTask.status !== 'rejected') {
    return { error: 'This task cannot be submitted' }
  }

  const { error: updateError } = await supabase
    .from('user_tasks')
    .update({
      status: 'submitted',
      proof_data: proofData || null,
      proof_url: proofUrl || null,
      submitted_at: new Date().toISOString(),
      rejection_reason: null, // Clear previous rejection reason
    })
    .eq('id', userTaskId)

  if (updateError) {
    return { error: 'Failed to submit task' }
  }

  revalidatePath('/tasks/[id]', 'page')
  revalidatePath('/my-tasks')
  revalidatePath('/')
  return { success: true }
}
