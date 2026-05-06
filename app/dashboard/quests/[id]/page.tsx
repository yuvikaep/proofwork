import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { TaskDetailView } from '@/components/task-detail-view'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function TaskDetailPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    notFound()
  }

  const { data: task } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single()

  if (!task) {
    notFound()
  }

  // Get user's progress on this task
  const { data: userTasks } = await supabase
    .from('user_tasks')
    .select('*')
    .eq('user_id', user.id)
    .eq('task_id', id)
    .order('created_at', { ascending: false })

  // Get the most recent submission
  const latestUserTask = userTasks?.[0] || null

  return <TaskDetailView task={task} userTask={latestUserTask} userId={user.id} />
}
