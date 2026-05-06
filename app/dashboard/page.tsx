import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Zap, 
  Target, 
  TrendingUp, 
  Award, 
  ArrowRight,
  CheckCircle2,
  Clock,
  Star,
  Activity,
  Users,
  Gift
} from 'lucide-react'
import type { Profile, UserTask, Task, UserBadge, Badge as BadgeType } from '@/lib/types'
import { cn } from '@/lib/utils'
import { DailyCheckin } from '@/components/daily-checkin'

export default async function DashboardPage() {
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

  // Redirect to onboarding if not completed
  if (profile && !profile.onboarding_completed) {
    redirect('/dashboard/onboarding')
  }

  // Get user stats
  const { data: userTasks } = await supabase
    .from('user_tasks')
    .select('*, task:tasks(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const { data: userBadges } = await supabase
    .from('user_badges')
    .select('*, badge:badges(*)')
    .eq('user_id', user.id)

  const { data: recentTasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(4)

  // Calculate stats
  const completedTasks = userTasks?.filter(t => t.status === 'approved').length || 0
  const pendingTasks = userTasks?.filter(t => t.status === 'submitted').length || 0
  const inProgressTasks = userTasks?.filter(t => t.status === 'in_progress').length || 0
  const totalXP = profile?.total_xp || 0
  const level = profile?.level || 1
  const badgeCount = userBadges?.length || 0

  // Calculate XP for next level
  const xpForCurrentLevel = (level - 1) * (level - 1) * 100
  const xpForNextLevel = level * level * 100
  const xpProgress = ((totalXP - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, <span className="text-gradient-purple-orange">{profile?.display_name || 'User'}</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Keep building your proof of work identity
          </p>
        </div>
        <Button asChild className="bg-gradient-to-r from-primary to-accent">
          <Link href="/dashboard/quests">
            Browse Quests
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Daily Check-in & Referral Card */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DailyCheckin 
          userId={user.id}
          currentStreak={profile?.current_streak || 0}
          lastCheckinDate={profile?.last_checkin_date || null}
        />
        
        {/* Quick Referral Card */}
        <Card className="glass-card border-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-primary/10" />
          <CardContent className="relative p-6 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-400">
                  <Gift className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Invite Friends</h3>
                  <p className="text-sm text-muted-foreground">Earn 100 XP per referral</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 mb-4">
                <span className="text-sm text-muted-foreground">Your Code:</span>
                <span className="font-mono font-bold tracking-widest text-lg">{profile?.referral_code || '---'}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-primary" />
                  <span>{profile?.total_referrals || 0} referrals</span>
                </div>
              </div>
            </div>
            <Button asChild className="mt-4 bg-gradient-to-r from-accent to-orange-400 hover:from-accent/90 hover:to-orange-400/90">
              <Link href="/dashboard/referrals">
                View Referrals
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total XP</p>
                <p className="text-3xl font-bold text-gradient-purple-orange">{totalXP.toLocaleString()}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent">
                <Zap className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-1">
                <span>Level {level}</span>
                <span>Level {level + 1}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                  style={{ width: `${Math.min(xpProgress, 100)}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed Quests</p>
                <p className="text-3xl font-bold">{completedTasks}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-400">
                <CheckCircle2 className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{inProgressTasks} in progress</span>
              <span className="text-muted">|</span>
              <span>{pendingTasks} pending review</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Level</p>
                <p className="text-3xl font-bold">{level}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-400">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <Badge variant="secondary" className="bg-accent/10 text-accent">
                <Star className="mr-1 h-3 w-3" />
                {xpForNextLevel - totalXP} XP to next level
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Badges Earned</p>
                <p className="text-3xl font-bold">{badgeCount}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-400">
                <Award className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <Link href="/dashboard/badges" className="text-xs text-primary hover:underline">
                View all badges
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Quests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Available Quests</h2>
          <Link href="/dashboard/quests" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recentTasks?.map((task: Task) => (
            <Link key={task.id} href={`/dashboard/quests/${task.id}`}>
              <Card className="glass-card border-0 h-full transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <Badge variant="secondary" className="bg-accent/10 text-accent">
                      +{task.xp_reward} XP
                    </Badge>
                  </div>
                  <h3 className="font-semibold line-clamp-1">{task.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                    {task.description}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <Badge variant="outline" className="text-xs capitalize">
                      {task.category}
                    </Badge>
                    <Badge variant="outline" className="text-xs capitalize">
                      {task.difficulty}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity & Badges */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userTasks && userTasks.length > 0 ? (
              <div className="space-y-3">
                {userTasks.slice(0, 5).map((ut: UserTask & { task: Task }) => (
                  <div key={ut.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-lg",
                        ut.status === 'approved' ? 'bg-green-500/10' :
                        ut.status === 'submitted' ? 'bg-yellow-500/10' :
                        ut.status === 'rejected' ? 'bg-red-500/10' :
                        'bg-primary/10'
                      )}>
                        {ut.status === 'approved' ? <CheckCircle2 className="h-4 w-4 text-green-500" /> :
                         ut.status === 'submitted' ? <Clock className="h-4 w-4 text-yellow-500" /> :
                         <Target className="h-4 w-4 text-primary" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium line-clamp-1">{ut.task?.title}</p>
                        <p className="text-xs text-muted-foreground capitalize">{ut.status.replace('_', ' ')}</p>
                      </div>
                    </div>
                    {ut.xp_earned > 0 && (
                      <Badge className="bg-accent/10 text-accent">+{ut.xp_earned} XP</Badge>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-6">
                No activity yet. Start completing quests!
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-accent" />
              Your Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userBadges && userBadges.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {userBadges.map((ub: UserBadge & { badge: BadgeType }) => (
                  <div key={ub.id} className="flex flex-col items-center gap-1 p-3 rounded-lg bg-muted/30">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-medium">{ub.badge?.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-6">
                No badges earned yet. Complete quests to earn badges!
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
