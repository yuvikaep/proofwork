'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import type { UserTask, Profile, Task } from '@/lib/types'
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG } from '@/lib/types'
import { formatDistanceToNow } from '@/lib/date-utils'
import { reviewSubmission } from '@/app/actions/admin'

interface AdminSubmissionsProps {
  submissions: (UserTask & { task: Task; user: Profile })[]
}

export function AdminSubmissions({ submissions }: AdminSubmissionsProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [rejectingId, setRejectingId] = useState<string | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')

  const handleApprove = (submissionId: string) => {
    startTransition(async () => {
      await reviewSubmission(submissionId, 'approve')
      router.refresh()
    })
  }

  const handleReject = () => {
    if (!rejectingId || !rejectionReason.trim()) return

    startTransition(async () => {
      await reviewSubmission(rejectingId, 'reject', rejectionReason)
      setRejectingId(null)
      setRejectionReason('')
      router.refresh()
    })
  }

  if (submissions.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-12 w-12 mx-auto mb-4 opacity-50"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        <p className="text-lg font-medium">All caught up!</p>
        <p className="text-sm">No pending submissions to review</p>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {submissions.map((submission) => {
          const categoryConfig = CATEGORY_CONFIG[submission.task.category]
          const difficultyConfig = DIFFICULTY_CONFIG[submission.task.difficulty]

          return (
            <Card key={submission.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{submission.task.title}</h3>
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
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Submitted by{' '}
                      <span className="font-medium text-foreground">
                        {submission.user?.display_name || 'Unknown User'}
                      </span>{' '}
                      {submission.submitted_at &&
                        formatDistanceToNow(new Date(submission.submitted_at))}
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
                    <span className="font-semibold">{submission.task.xp_reward} XP</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="text-sm font-medium mb-2">Proof Submitted</h4>
                  {submission.proof_url && (
                    <a
                      href={submission.proof_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline break-all"
                    >
                      {submission.proof_url}
                    </a>
                  )}
                  {submission.proof_data && (
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                      {submission.proof_data}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setRejectingId(submission.id)}
                    disabled={isPending}
                  >
                    Reject
                  </Button>
                  <Button
                    onClick={() => handleApprove(submission.id)}
                    disabled={isPending}
                  >
                    {isPending ? 'Processing...' : 'Approve'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog open={!!rejectingId} onOpenChange={(open) => !open && setRejectingId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Submission</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this submission. This will be shown to
              the user.
            </DialogDescription>
          </DialogHeader>
          <Input
            placeholder="Rejection reason..."
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectingId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={!rejectionReason.trim() || isPending}
            >
              Reject Submission
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
