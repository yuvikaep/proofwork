import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { TaskCard } from '@/components/task-card'
import { TaskFilters } from '@/components/task-filters'
import type { Task, UserTask, TaskCategory } from '@/lib/types'

interface PageProps {
  searchParams: Promise<{ category?: string; difficulty?: string }>
}

export default async function QuestsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Check onboarding
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarding_completed')
    .eq('id', user.id)
    .single()

  if (profile && !profile.onboarding_completed) {
    redirect('/dashboard/onboarding')
  }

  // Build query for tasks
  let tasksQuery = supabase.from('tasks').select('*').eq('is_active', true)

  if (params.category) {
    tasksQuery = tasksQuery.eq('category', params.category)
  }
  if (params.difficulty) {
    tasksQuery = tasksQuery.eq('difficulty', params.difficulty)
  }

  const { data: tasks } = await tasksQuery.order('created_at', { ascending: false })

  // Get user's task progress
  const { data: userTasks } = await supabase
    .from('user_tasks')
    .select('*')
    .eq('user_id', user.id)

  // Create a map of task_id to user_task for easy lookup
  const userTaskMap = new Map<string, UserTask>()
  userTasks?.forEach((ut) => {
    const existing = userTaskMap.get(ut.task_id)
    if (!existing || ut.created_at > existing.created_at) {
      userTaskMap.set(ut.task_id, ut)
    }
  })

  // Group tasks by category
  const tasksByCategory = (tasks || []).reduce((acc, task) => {
    if (!acc[task.category]) {
      acc[task.category] = []
    }
    acc[task.category].push(task)
    return acc
  }, {} as Record<TaskCategory, Task[]>)

  const categoryOrder: TaskCategory[] = ['onboarding', 'social', 'skill', 'job', 'web3']
  const categoryLabels: Record<TaskCategory, string> = {
    onboarding: 'Get Started',
    social: 'Social Quests',
    skill: 'Skill Building',
    job: 'Career Quests',
    web3: 'Web3 Quests',
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient-purple-orange">Quests</span>
          </h1>
          <p className="text-muted-foreground">
            Complete quests to earn XP and build your proof of work
          </p>
        </div>
        <TaskFilters />
      </div>

      {params.category || params.difficulty ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(tasks || []).map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              userTask={userTaskMap.get(task.id)}
            />
          ))}
          {(!tasks || tasks.length === 0) && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No quests found matching your filters.
            </div>
          )}
        </div>
      ) : (
        categoryOrder.map((category) => {
          const categoryTasks = tasksByCategory[category]
          if (!categoryTasks?.length) return null

          return (
            <section key={category} className="space-y-4">
              <h2 className="text-xl font-semibold">{categoryLabels[category]}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categoryTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    userTask={userTaskMap.get(task.id)}
                  />
                ))}
              </div>
            </section>
          )
        })
      )}
    </div>
  )
}
