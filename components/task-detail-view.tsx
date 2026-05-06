'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { cn } from '@/lib/utils'
import type { Task, UserTask } from '@/lib/types'
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG, STATUS_CONFIG } from '@/lib/types'
import { startTask, submitTask } from '@/app/actions/tasks'

interface TaskDetailViewProps {
  task: Task
  userTask: UserTask | null
  userId: string
}

export function TaskDetailView({ task, userTask, userId }: TaskDetailViewProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [proofData, setProofData] = useState('')
  const [proofUrl, setProofUrl] = useState('')

  const categoryConfig = CATEGORY_CONFIG[task.category]
  const difficultyConfig = DIFFICULTY_CONFIG[task.difficulty]

  const canStart = !userTask || (task.is_repeatable && userTask.status === 'approved')
  const canSubmit = userTask?.status === 'in_progress' || userTask?.status === 'rejected'
  const isCompleted = userTask?.status === 'approved'
  const isSubmitted = userTask?.status === 'submitted'

  const handleStart = () => {
    setError(null)
    startTransition(async () => {
      const result = await startTask(task.id)
      if (result.error) {
        setError(result.error)
      } else {
        router.refresh()
      }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!proofData && !proofUrl) {
      setError('Please provide proof of completion')
      return
    }

    startTransition(async () => {
      const result = await submitTask(userTask!.id, proofData, proofUrl)
      if (result.error) {
        setError(result.error)
      } else {
        router.refresh()
      }
    })
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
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
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        Back to Tasks
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-2xl">{task.title}</CardTitle>
              <CardDescription className="text-base">
                {task.description}
              </CardDescription>
            </div>
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary shrink-0">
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
              <span className="font-bold">{task.xp_reward} XP</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <span
              className={cn(
                'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium',
                categoryConfig.color
              )}
            >
              {categoryConfig.label}
            </span>
            <span
              className={cn(
                'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium',
                difficultyConfig.color
              )}
            >
              {difficultyConfig.label}
            </span>
            {task.is_repeatable && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                Repeatable
              </span>
            )}
            {userTask && (
              <span
                className={cn(
                  'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium',
                  STATUS_CONFIG[userTask.status].color
                )}
              >
                {STATUS_CONFIG[userTask.status].label}
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {task.instructions && (
            <div className="space-y-2">
              <h3 className="font-semibold">Instructions</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {task.instructions}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="font-semibold">Proof Required</h3>
            <p className="text-sm text-muted-foreground">
              {task.proof_type === 'text' && 'Submit a text description as proof'}
              {task.proof_type === 'link' && 'Submit a URL/link as proof'}
              {task.proof_type === 'image' && 'Upload an image as proof'}
              {task.proof_type === 'file' && 'Upload a file as proof'}
            </p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {userTask?.status === 'rejected' && userTask.rejection_reason && (
            <Alert variant="destructive">
              <AlertDescription>
                <strong>Rejection reason:</strong> {userTask.rejection_reason}
              </AlertDescription>
            </Alert>
          )}

          {isCompleted && (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <div>
                <p className="font-semibold">Task Completed!</p>
                <p className="text-sm">You earned {userTask.xp_earned} XP</p>
              </div>
            </div>
          )}

          {isSubmitted && (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" x2="12" y1="8" y2="12" />
                <line x1="12" x2="12.01" y1="16" y2="16" />
              </svg>
              <div>
                <p className="font-semibold">Awaiting Review</p>
                <p className="text-sm">Your submission is being reviewed by an admin</p>
              </div>
            </div>
          )}

          {canStart && (
            <Button onClick={handleStart} disabled={isPending} className="w-full">
              {isPending ? 'Starting...' : task.is_repeatable && userTask ? 'Start Again' : 'Start Task'}
            </Button>
          )}

          {canSubmit && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {task.proof_type === 'link' ? 'Proof URL' : 'Proof Description'}
                </label>
                {task.proof_type === 'link' ? (
                  <Input
                    type="url"
                    placeholder="https://..."
                    value={proofUrl}
                    onChange={(e) => setProofUrl(e.target.value)}
                  />
                ) : (
                  <Textarea
                    placeholder="Describe how you completed this task..."
                    value={proofData}
                    onChange={(e) => setProofData(e.target.value)}
                    rows={4}
                  />
                )}
              </div>
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? 'Submitting...' : 'Submit for Review'}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
