import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Badge as BadgeUI } from '@/components/ui/badge'
import { 
  Award, 
  Star, 
  Trophy, 
  Zap, 
  Target, 
  Wallet, 
  Users, 
  Rocket, 
  Flame,
  Crown,
  Lock
} from 'lucide-react'
import type { Badge, UserBadge } from '@/lib/types'
import { cn } from '@/lib/utils'

const BADGE_ICONS: Record<string, React.ElementType> = {
  footprints: Target,
  star: Star,
  target: Target,
  crown: Crown,
  zap: Zap,
  trophy: Trophy,
  wallet: Wallet,
  users: Users,
  rocket: Rocket,
  flame: Flame,
}

export default async function BadgesPage() {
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

  // Get all badges
  const { data: allBadges } = await supabase
    .from('badges')
    .select('*')
    .eq('is_active', true)
    .order('category')

  // Get user's earned badges
  const { data: userBadges } = await supabase
    .from('user_badges')
    .select('badge_id, earned_at')
    .eq('user_id', user.id)

  const earnedBadgeIds = new Set(userBadges?.map(ub => ub.badge_id) || [])
  const earnedBadgeMap = new Map(userBadges?.map(ub => [ub.badge_id, ub.earned_at]) || [])

  // Group badges by category
  const badgesByCategory = (allBadges || []).reduce((acc, badge) => {
    if (!acc[badge.category]) {
      acc[badge.category] = []
    }
    acc[badge.category].push(badge)
    return acc
  }, {} as Record<string, Badge[]>)

  const categoryLabels: Record<string, { label: string; gradient: string }> = {
    achievement: { label: 'Achievements', gradient: 'from-primary to-accent' },
    level: { label: 'Level Milestones', gradient: 'from-accent to-orange-400' },
    special: { label: 'Special Badges', gradient: 'from-yellow-400 to-amber-500' },
    streak: { label: 'Streak Badges', gradient: 'from-red-400 to-orange-400' },
  }

  const earnedCount = userBadges?.length || 0
  const totalCount = allBadges?.length || 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-gradient-purple-orange">Badges</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Collect badges by completing quests and reaching milestones
        </p>
      </div>

      {/* Progress Card */}
      <Card className="glass-card border-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
        <CardContent className="relative p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Badges Collected</p>
              <p className="text-4xl font-bold text-gradient-purple-orange">
                {earnedCount} / {totalCount}
              </p>
            </div>
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
              <Award className="h-10 w-10 text-white" />
            </div>
          </div>
          <div className="mt-4">
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${totalCount > 0 ? (earnedCount / totalCount) * 100 : 0}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Badge Categories */}
      {Object.entries(categoryLabels).map(([category, config]) => {
        const badges = badgesByCategory[category]
        if (!badges?.length) return null

        return (
          <section key={category} className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <div className={`h-6 w-6 rounded-lg bg-gradient-to-br ${config.gradient} flex items-center justify-center`}>
                <Award className="h-3 w-3 text-white" />
              </div>
              {config.label}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {badges.map((badge) => {
                const isEarned = earnedBadgeIds.has(badge.id)
                const earnedAt = earnedBadgeMap.get(badge.id)
                const Icon = BADGE_ICONS[badge.icon] || Award

                return (
                  <Card 
                    key={badge.id} 
                    className={cn(
                      "glass-card border-0 transition-all",
                      isEarned 
                        ? "hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10" 
                        : "opacity-60 grayscale"
                    )}
                  >
                    <CardContent className="p-6 text-center relative">
                      {!isEarned && (
                        <div className="absolute top-3 right-3">
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        </div>
                      )}
                      <div className={cn(
                        "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg mb-4",
                        isEarned 
                          ? `bg-gradient-to-br ${config.gradient}` 
                          : "bg-muted"
                      )}>
                        <Icon className={cn(
                          "h-8 w-8",
                          isEarned ? "text-white" : "text-muted-foreground"
                        )} />
                      </div>
                      <h3 className="font-bold">{badge.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {badge.description}
                      </p>
                      {isEarned && earnedAt && (
                        <BadgeUI variant="secondary" className="mt-3 bg-primary/10 text-primary">
                          Earned {new Date(earnedAt).toLocaleDateString()}
                        </BadgeUI>
                      )}
                      {!isEarned && badge.requirement_type !== 'special' && (
                        <p className="text-xs text-muted-foreground mt-3">
                          {badge.requirement_type === 'xp' && `Earn ${badge.requirement_value} XP`}
                          {badge.requirement_type === 'tasks_completed' && `Complete ${badge.requirement_value} tasks`}
                          {badge.requirement_type === 'level' && `Reach Level ${badge.requirement_value}`}
                          {badge.requirement_type === 'streak' && `${badge.requirement_value} day streak`}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
