'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import type { UserTask, TaskStatus } from '@/lib/types'
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG, STATUS_CONFIG } from '@/lib/types'
import { formatDistanceToNow } from '@/lib/date-utils'

interface MyTasksListProps {
  userTasks: (UserTask & { task: NonNullable<UserTask['task']> })[]
}

export function MyTasksList({ userTasks }: MyTasksListProps) {
  const [activeTab, setActiveTab] = useState<string>('all')

  const filteredTasks =
    activeTab === 'all'
      ? userTasks
      : userTasks.filter((t) => t.status === activeTab)

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList>
        <TabsTrigger value="all">All ({userTasks.length})</TabsTrigger>
        <TabsTrigger value="in_progress">
          In Progress ({userTasks.filter((t) => t.status === 'in_progress').length})
        </TabsTrigger>
        <TabsTrigger value="submitted">
          Submitted ({userTasks.filter((t) => t.status === 'submitted').length})
        </TabsTrigger>
        <TabsTrigger value="approved">
          Approved ({userTasks.filter((t) => t.status === 'approved').length})
        </TabsTrigger>
        <TabsTrigger value="rejected">
          Rejected ({userTasks.filter((t) => t.status === 'rejected').length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value={activeTab} className="mt-6">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No tasks found
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((userTask) => (
              <TaskListItem key={userTask.id} userTask={userTask} />
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  )
}

function TaskListItem({
  userTask,
}: {
  userTask: UserTask & { task: NonNullable<UserTask['task']> }
}) {
  const task = userTask.task
  const categoryConfig = CATEGORY_CONFIG[task.category]
  const difficultyConfig = DIFFICULTY_CONFIG[task.difficulty]
  const statusConfig = STATUS_CONFIG[userTask.status]

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{task.title}</h3>
              <span
                className={cn(
                  'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                  statusConfig.color
                )}
              >
                {statusConfig.label}
              </span>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {task.description}
            </p>
          </div>
          <div className="flex items-center gap-1 text-primary shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span className="font-semibold">
              {userTask.status === 'approved' ? userTask.xp_earned : task.xp_reward} XP
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <span
              className={cn(
                'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                categoryConfig.color
              )}
            >
              {categoryConfig.label}
            </span>
            <span
              className={cn(
                'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                difficultyConfig.color
              )}
            >
              {difficultyConfig.label}
            </span>
            <span className="text-xs text-muted-foreground">
              {userTask.status === 'approved' && userTask.reviewed_at
                ? `Completed ${formatDistanceToNow(new Date(userTask.reviewed_at))}`
                : userTask.status === 'submitted' && userTask.submitted_at
                ? `Submitted ${formatDistanceToNow(new Date(userTask.submitted_at))}`
                : `Started ${formatDistanceToNow(new Date(userTask.started_at))}`}
            </span>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href={`/dashboard/tasks/${task.id}`}>
              {userTask.status === 'in_progress'
                ? 'Continue'
                : userTask.status === 'rejected'
                ? 'Retry'
                : 'View'}
            </Link>
          </Button>
        </div>
        {userTask.status === 'rejected' && userTask.rejection_reason && (
          <div className="mt-3 p-3 rounded-md bg-destructive/10 text-destructive text-sm">
            <strong>Rejection reason:</strong> {userTask.rejection_reason}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
