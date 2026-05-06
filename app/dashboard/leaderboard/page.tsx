import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import type { Profile } from '@/lib/types'

export default async function LeaderboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get top 50 users by XP
  const { data: leaderboard } = await supabase
    .from('profiles')
    .select('*')
    .order('total_xp', { ascending: false })
    .limit(50)

  // Get current user's rank
  let userRank: number | null = null
  let userProfile: Profile | null = null

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    userProfile = profile

    if (profile) {
      const { count } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .gt('total_xp', profile.total_xp)

      userRank = (count || 0) + 1
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">
          See how you rank against other users
        </p>
      </div>

      {userProfile && userRank && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Your Ranking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-lg">
                #{userRank}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{userProfile.display_name || 'You'}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-medium text-primary">
                    {userProfile.total_xp} XP
                  </span>
                  <span>Level {userProfile.level}</span>
                </div>
              </div>
              <XPProgressRing xp={userProfile.total_xp} level={userProfile.level} />
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Top Performers</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {leaderboard?.map((profile, index) => (
              <LeaderboardRow
                key={profile.id}
                profile={profile}
                rank={index + 1}
                isCurrentUser={profile.id === user?.id}
              />
            ))}
            {(!leaderboard || leaderboard.length === 0) && (
              <div className="text-center py-12 text-muted-foreground">
                No users yet. Be the first to complete tasks!
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function LeaderboardRow({
  profile,
  rank,
  isCurrentUser,
}: {
  profile: Profile
  rank: number
  isCurrentUser: boolean
}) {
  const initials = profile.display_name
    ? profile.display_name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '??'

  return (
    <div
      className={cn(
        'flex items-center gap-4 px-6 py-4 transition-colors',
        isCurrentUser && 'bg-primary/5',
        rank <= 3 && 'bg-gradient-to-r',
        rank === 1 && 'from-yellow-500/10 to-transparent',
        rank === 2 && 'from-gray-400/10 to-transparent',
        rank === 3 && 'from-amber-600/10 to-transparent'
      )}
    >
      <div
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm',
          rank === 1 && 'bg-yellow-500 text-yellow-950',
          rank === 2 && 'bg-gray-400 text-gray-900',
          rank === 3 && 'bg-amber-600 text-amber-950',
          rank > 3 && 'bg-muted text-muted-foreground'
        )}
      >
        {rank}
      </div>
      <Avatar className="h-10 w-10">
        <AvatarImage src={profile.avatar_url || ''} />
        <AvatarFallback className="bg-primary/10 text-primary">
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className={cn('font-medium truncate', isCurrentUser && 'text-primary')}>
          {profile.display_name || 'Anonymous'}
          {isCurrentUser && ' (You)'}
        </p>
        <p className="text-sm text-muted-foreground">Level {profile.level}</p>
      </div>
      <div className="text-right">
        <div className="flex items-center gap-1 text-primary font-semibold">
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
          {profile.total_xp}
        </div>
        <p className="text-xs text-muted-foreground">XP</p>
      </div>
    </div>
  )
}

function XPProgressRing({ xp, level }: { xp: number; level: number }) {
  // Calculate progress to next level
  const currentLevelXp = Math.pow(level - 1, 2) * 100
  const nextLevelXp = Math.pow(level, 2) * 100
  const progressXp = xp - currentLevelXp
  const neededXp = nextLevelXp - currentLevelXp
  const progress = Math.min(100, (progressXp / neededXp) * 100)

  const radius = 24
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className="relative w-16 h-16">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          className="text-muted"
        />
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="text-primary transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold">{level}</span>
      </div>
    </div>
  )
}
