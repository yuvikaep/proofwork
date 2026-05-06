'use client'

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Task, UserTask } from '@/lib/types'
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG, STATUS_CONFIG } from '@/lib/types'
import Link from 'next/link'

interface TaskCardProps {
  task: Task
  userTask?: UserTask | null
}

export function TaskCard({ task, userTask }: TaskCardProps) {
  const categoryConfig = CATEGORY_CONFIG[task.category]
  const difficultyConfig = DIFFICULTY_CONFIG[task.difficulty]

  return (
    <Card className="group relative overflow-hidden transition-all hover:shadow-md">
      <div className="absolute inset-x-0 top-0 h-1 bg-primary/20 group-hover:bg-primary/40 transition-colors" />
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <h3 className="font-semibold leading-tight text-balance">{task.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {task.description}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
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
          {task.is_repeatable && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
              Repeatable
            </span>
          )}
          {userTask && (
            <span
              className={cn(
                'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                STATUS_CONFIG[userTask.status].color
              )}
            >
              {STATUS_CONFIG[userTask.status].label}
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-0">
        <div className="flex items-center gap-1 text-primary">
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
          <span className="font-semibold">{task.xp_reward} XP</span>
        </div>
        <Button asChild size="sm" variant={userTask ? 'outline' : 'default'}>
          <Link href={`/dashboard/quests/${task.id}`}>
            {userTask?.status === 'in_progress'
              ? 'Continue'
              : userTask?.status === 'submitted'
              ? 'View'
              : userTask?.status === 'approved'
              ? 'Completed'
              : userTask?.status === 'rejected'
              ? 'Retry'
              : 'Start'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
