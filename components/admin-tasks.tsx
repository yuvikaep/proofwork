'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'
import type { Task, TaskCategory, TaskDifficulty, ProofType } from '@/lib/types'
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG } from '@/lib/types'
import { createTask, updateTask, toggleTaskActive } from '@/app/actions/admin'

interface AdminTasksProps {
  tasks: Task[]
}

export function AdminTasks({ tasks }: AdminTasksProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  const handleToggleActive = (taskId: string, isActive: boolean) => {
    startTransition(async () => {
      await toggleTaskActive(taskId, !isActive)
      router.refresh()
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 mr-2"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
              Create Task
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
              <DialogDescription>
                Add a new task for users to complete and earn XP
              </DialogDescription>
            </DialogHeader>
            <TaskForm
              onSubmit={async (data) => {
                startTransition(async () => {
                  await createTask(data)
                  setIsCreateOpen(false)
                  router.refresh()
                })
              }}
              isPending={isPending}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => {
          const categoryConfig = CATEGORY_CONFIG[task.category]
          const difficultyConfig = DIFFICULTY_CONFIG[task.difficulty]

          return (
            <Card key={task.id} className={cn(!task.is_active && 'opacity-60')}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{task.title}</h3>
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
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {task.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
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
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {task.is_active ? 'Active' : 'Inactive'}
                      </span>
                      <Switch
                        checked={task.is_active}
                        onCheckedChange={() => handleToggleActive(task.id, task.is_active)}
                        disabled={isPending}
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

interface TaskFormData {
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

function TaskForm({
  onSubmit,
  isPending,
  initialData,
}: {
  onSubmit: (data: TaskFormData) => Promise<void>
  isPending: boolean
  initialData?: Partial<TaskFormData>
}) {
  const [formData, setFormData] = useState<TaskFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    category: initialData?.category || 'onboarding',
    difficulty: initialData?.difficulty || 'easy',
    xp_reward: initialData?.xp_reward || 20,
    proof_type: initialData?.proof_type || 'text',
    instructions: initialData?.instructions || '',
    is_repeatable: initialData?.is_repeatable || false,
    cooldown_hours: initialData?.cooldown_hours || 0,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Title</label>
          <Input
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Task title"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">XP Reward</label>
          <Input
            type="number"
            value={formData.xp_reward}
            onChange={(e) => setFormData({ ...formData, xp_reward: parseInt(e.target.value) || 0 })}
            min={1}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Description</label>
        <Textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Brief description of the task"
          rows={2}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium">Category</label>
          <Select
            value={formData.category}
            onValueChange={(v) => setFormData({ ...formData, category: v as TaskCategory })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="onboarding">Onboarding</SelectItem>
              <SelectItem value="social">Social</SelectItem>
              <SelectItem value="skill">Skill</SelectItem>
              <SelectItem value="job">Job</SelectItem>
              <SelectItem value="web3">Web3</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Difficulty</label>
          <Select
            value={formData.difficulty}
            onValueChange={(v) => setFormData({ ...formData, difficulty: v as TaskDifficulty })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Proof Type</label>
          <Select
            value={formData.proof_type}
            onValueChange={(v) => setFormData({ ...formData, proof_type: v as ProofType })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="text">Text</SelectItem>
              <SelectItem value="link">Link/URL</SelectItem>
              <SelectItem value="image">Image</SelectItem>
              <SelectItem value="file">File</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Instructions</label>
        <Textarea
          value={formData.instructions}
          onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
          placeholder="Detailed instructions for completing the task"
          rows={3}
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Switch
            id="repeatable"
            checked={formData.is_repeatable}
            onCheckedChange={(checked) => setFormData({ ...formData, is_repeatable: checked })}
          />
          <label htmlFor="repeatable" className="text-sm">
            Repeatable
          </label>
        </div>
        {formData.is_repeatable && (
          <div className="flex items-center gap-2">
            <label className="text-sm">Cooldown (hours):</label>
            <Input
              type="number"
              value={formData.cooldown_hours}
              onChange={(e) => setFormData({ ...formData, cooldown_hours: parseInt(e.target.value) || 0 })}
              className="w-20"
              min={0}
            />
          </div>
        )}
      </div>

      <DialogFooter>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Creating...' : 'Create Task'}
        </Button>
      </DialogFooter>
    </form>
  )
}
