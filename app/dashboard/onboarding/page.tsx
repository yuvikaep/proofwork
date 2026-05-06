import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { OnboardingFlow } from '@/components/onboarding-flow'
import type { Task, UserTask } from '@/lib/types'

export default async function OnboardingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // If onboarding is already completed, redirect to dashboard
  if (profile?.onboarding_completed) {
    redirect('/dashboard')
  }

  // Get onboarding tasks
  const { data: onboardingTasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('category', 'onboarding')
    .eq('is_active', true)
    .order('created_at', { ascending: true })

  // Get user's progress on onboarding tasks
  const { data: userTasks } = await supabase
    .from('user_tasks')
    .select('*')
    .eq('user_id', user.id)
    .in('task_id', onboardingTasks?.map(t => t.id) || [])

  const userTaskMap = new Map<string, UserTask>()
  userTasks?.forEach((ut) => {
    userTaskMap.set(ut.task_id, ut)
  })

  return (
    <OnboardingFlow 
      tasks={onboardingTasks as Task[] || []} 
      userTaskMap={Object.fromEntries(userTaskMap)}
      profile={profile}
    />
  )
}
