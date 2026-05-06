import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Target, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Zap,
  TrendingUp,
  Calendar
} from 'lucide-react'
import type { UserTask, Task, XPTransaction } from '@/lib/types'
import { cn } from '@/lib/utils'

export default async function ActivityPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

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

  // Get user's task history
  const { data: userTasks } = await supabase
    .from('user_tasks')
    .select('*, task:tasks(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Get XP transactions
  const { data: xpTransactions } = await supabase
    .from('xp_transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(50)

  // Group by status
  const inProgress = userTasks?.filter(t => t.status === 'in_progress') || []
  const submitted = userTasks?.filter(t => t.status === 'submitted') || []
  const approved = userTasks?.filter(t => t.status === 'approved') || []
  const rejected = userTasks?.filter(t => t.status === 'rejected') || []

  const statusConfig = {
    in_progress: { icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10', label: 'In Progress' },
    submitted: { icon: Target, color: 'text-yellow-500', bg: 'bg-yellow-500/10', label: 'Pending Review' },
    approved: { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10', label: 'Approved' },
    rejected: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/10', label: 'Rejected' },
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-gradient-purple-orange">My Activity</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Track your quest progress and XP earnings
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: 'In Progress', count: inProgress.length, color: 'from-blue-500 to-blue-400' },
          { label: 'Pending Review', count: submitted.length, color: 'from-yellow-500 to-amber-400' },
          { label: 'Completed', count: approved.length, color: 'from-green-500 to-emerald-400' },
          { label: 'Rejected', count: rejected.length, color: 'from-red-500 to-red-400' },
        ].map((stat, i) => (
          <Card key={i} className="glass-card border-0">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{stat.count}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="all">All Activity</TabsTrigger>
          <TabsTrigger value="xp">XP History</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {userTasks && userTasks.length > 0 ? (
            userTasks.map((ut: UserTask & { task: Task }) => {
              const config = statusConfig[ut.status]
              const Icon = config.icon

              return (
                <Card key={ut.id} className="glass-card border-0">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-xl flex-shrink-0",
                        config.bg
                      )}>
                        <Icon className={cn("h-6 w-6", config.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold">{ut.task?.title}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {ut.task?.description}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-1 flex-shrink-0">
                            <Badge variant="secondary" className={cn(config.bg, config.color)}>
                              {config.label}
                            </Badge>
                            {ut.xp_earned > 0 && (
                              <Badge className="bg-accent/10 text-accent">
                                +{ut.xp_earned} XP
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Started {new Date(ut.started_at).toLocaleDateString()}
                          </span>
                          {ut.submitted_at && (
                            <span>Submitted {new Date(ut.submitted_at).toLocaleDateString()}</span>
                          )}
                          {ut.reviewed_at && (
                            <span>Reviewed {new Date(ut.reviewed_at).toLocaleDateString()}</span>
                          )}
                        </div>
                        {ut.rejection_reason && (
                          <p className="mt-2 text-sm text-red-500 bg-red-500/10 p-2 rounded-lg">
                            {ut.rejection_reason}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          ) : (
            <Card className="glass-card border-0">
              <CardContent className="p-12 text-center">
                <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">No activity yet</h3>
                <p className="text-sm text-muted-foreground">
                  Start completing quests to see your activity here
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="xp" className="space-y-4">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                XP Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {xpTransactions && xpTransactions.length > 0 ? (
                <div className="space-y-3">
                  {xpTransactions.map((tx: XPTransaction) => (
                    <div 
                      key={tx.id} 
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl",
                          tx.transaction_type === 'credit' 
                            ? 'bg-green-500/10' 
                            : 'bg-red-500/10'
                        )}>
                          {tx.transaction_type === 'credit' ? (
                            <TrendingUp className="h-5 w-5 text-green-500" />
                          ) : (
                            <TrendingUp className="h-5 w-5 text-red-500 rotate-180" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{tx.description || tx.source_type}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(tx.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <span className={cn(
                        "font-bold",
                        tx.transaction_type === 'credit' ? 'text-green-500' : 'text-red-500'
                      )}>
                        {tx.transaction_type === 'credit' ? '+' : '-'}{tx.amount} XP
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-6">
                  No XP transactions yet
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
