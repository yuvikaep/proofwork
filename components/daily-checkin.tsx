'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { createClient } from '@/lib/supabase/client'
import { Flame, Zap, Calendar, CheckCircle2, Gift, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import confetti from 'canvas-confetti'

interface DailyCheckinProps {
  userId: string
  currentStreak: number
  lastCheckinDate: string | null
}

// XP rewards based on streak day
const getStreakXP = (streakDay: number): number => {
  if (streakDay >= 30) return 50
  if (streakDay >= 14) return 35
  if (streakDay >= 7) return 25
  if (streakDay >= 3) return 15
  return 10
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function DailyCheckin({ userId, currentStreak, lastCheckinDate }: DailyCheckinProps) {
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [streak, setStreak] = useState(currentStreak)
  const [loading, setLoading] = useState(false)
  const [xpEarned, setXpEarned] = useState(0)
  const [showReward, setShowReward] = useState(false)
  const [weekCheckins, setWeekCheckins] = useState<boolean[]>([false, false, false, false, false, false, false])

  useEffect(() => {
    // Check if already checked in today
    const today = new Date().toISOString().split('T')[0]
    if (lastCheckinDate === today) {
      setIsCheckedIn(true)
    }

    // Calculate streak continuation
    if (lastCheckinDate) {
      const lastDate = new Date(lastCheckinDate)
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      
      // If last check-in was not yesterday or today, streak is broken
      if (lastDate.toDateString() !== yesterday.toDateString() && lastCheckinDate !== today) {
        setStreak(0)
      }
    }

    // Load week's checkins
    loadWeekCheckins()
  }, [lastCheckinDate])

  const loadWeekCheckins = async () => {
    const supabase = createClient()
    const today = new Date()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - today.getDay())
    
    const { data } = await supabase
      .from('daily_checkins')
      .select('checkin_date')
      .eq('user_id', userId)
      .gte('checkin_date', startOfWeek.toISOString().split('T')[0])
      .lte('checkin_date', today.toISOString().split('T')[0])

    if (data) {
      const checkinDates = data.map(d => new Date(d.checkin_date).getDay())
      const newWeekCheckins = WEEKDAYS.map((_, index) => checkinDates.includes(index))
      setWeekCheckins(newWeekCheckins)
    }
  }

  const handleCheckin = async () => {
    setLoading(true)
    const supabase = createClient()
    const today = new Date().toISOString().split('T')[0]
    
    // Calculate new streak
    let newStreak = 1
    if (lastCheckinDate) {
      const lastDate = new Date(lastCheckinDate)
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      
      if (lastDate.toDateString() === yesterday.toDateString()) {
        newStreak = streak + 1
      }
    }

    const xp = getStreakXP(newStreak)

    try {
      // Insert checkin record
      const { error: checkinError } = await supabase
        .from('daily_checkins')
        .insert({
          user_id: userId,
          checkin_date: today,
          xp_earned: xp,
          streak_day: newStreak
        })

      if (checkinError) throw checkinError

      // Update profile with new streak and XP
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          current_streak: newStreak,
          longest_streak: Math.max(newStreak, currentStreak),
          last_checkin_date: today,
          total_xp: supabase.rpc ? undefined : undefined // Will use RPC for atomic update
        })
        .eq('id', userId)

      // Add XP transaction
      await supabase
        .from('xp_transactions')
        .insert({
          user_id: userId,
          source_type: 'streak',
          amount: xp,
          transaction_type: 'credit',
          description: `Daily check-in (Day ${newStreak})`
        })

      // Update profile XP
      await supabase.rpc('award_xp', {
        p_user_id: userId,
        p_amount: xp,
        p_source_type: 'streak',
        p_description: `Daily check-in (Day ${newStreak})`
      }).catch(() => {
        // Fallback if RPC doesn't exist - update directly
        supabase
          .from('profiles')
          .update({ total_xp: supabase.sql`total_xp + ${xp}` })
          .eq('id', userId)
      })

      setIsCheckedIn(true)
      setStreak(newStreak)
      setXpEarned(xp)
      setShowReward(true)

      // Update week checkins
      const todayIndex = new Date().getDay()
      setWeekCheckins(prev => {
        const newCheckins = [...prev]
        newCheckins[todayIndex] = true
        return newCheckins
      })

      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#f97316', '#22c55e']
      })

      setTimeout(() => setShowReward(false), 3000)
    } catch (error) {
      console.error('Check-in failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const todayIndex = new Date().getDay()

  return (
    <Card className="glass-card border-0 overflow-hidden relative">
      {/* Glow effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
      
      <CardContent className="p-6 relative">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Left side - Streak info */}
          <div className="flex items-center gap-4">
            <div className={cn(
              "relative flex h-16 w-16 items-center justify-center rounded-2xl transition-all",
              isCheckedIn 
                ? "bg-gradient-to-br from-primary to-accent" 
                : "bg-gradient-to-br from-primary/20 to-accent/20"
            )}>
              {isCheckedIn ? (
                <CheckCircle2 className="h-8 w-8 text-white" />
              ) : (
                <Calendar className="h-8 w-8 text-primary" />
              )}
              {streak > 0 && (
                <div className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                  <Flame className="h-3 w-3" />
                </div>
              )}
            </div>
            
            <div>
              <h3 className="text-lg font-bold">Daily Check-in</h3>
              <div className="flex items-center gap-2 mt-1">
                <Flame className="h-4 w-4 text-accent" />
                <span className="text-sm">
                  <span className="font-bold text-accent">{streak}</span>
                  <span className="text-muted-foreground"> day streak</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right side - Check-in button or status */}
          <div className="flex flex-col items-end gap-2">
            {isCheckedIn ? (
              <>
                <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  Checked in today!
                </Badge>
                {showReward && (
                  <div className="flex items-center gap-2 text-accent animate-bounce">
                    <Sparkles className="h-4 w-4" />
                    <span className="font-bold">+{xpEarned} XP</span>
                  </div>
                )}
              </>
            ) : (
              <>
                <Button 
                  onClick={handleCheckin} 
                  disabled={loading}
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">
                        <Zap className="h-4 w-4" />
                      </span>
                      Checking in...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Gift className="h-4 w-4" />
                      Check In (+{getStreakXP(streak + 1)} XP)
                    </span>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground">
                  {streak > 0 ? `Keep your ${streak} day streak!` : 'Start your streak today!'}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Week progress */}
        <div className="mt-6 pt-4 border-t border-border/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">This week</span>
            <span className="text-xs text-muted-foreground">
              {weekCheckins.filter(Boolean).length}/7 days
            </span>
          </div>
          <div className="flex justify-between gap-1">
            {WEEKDAYS.map((day, index) => (
              <div key={day} className="flex flex-col items-center gap-1">
                <div 
                  className={cn(
                    "w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all",
                    weekCheckins[index] 
                      ? "bg-gradient-to-br from-primary to-accent" 
                      : index === todayIndex && !isCheckedIn
                        ? "bg-primary/20 border-2 border-primary border-dashed"
                        : "bg-muted/50",
                    index === todayIndex && "ring-2 ring-primary/50 ring-offset-2 ring-offset-background"
                  )}
                >
                  {weekCheckins[index] ? (
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  ) : (
                    <span className={cn(
                      "text-xs",
                      index === todayIndex ? "text-primary font-bold" : "text-muted-foreground"
                    )}>
                      {index < todayIndex ? '—' : ''}
                    </span>
                  )}
                </div>
                <span className={cn(
                  "text-[10px]",
                  index === todayIndex ? "text-primary font-bold" : "text-muted-foreground"
                )}>
                  {day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Streak rewards info */}
        <div className="mt-4 p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="h-4 w-4 text-accent" />
            <span className="text-xs font-medium">Streak Rewards</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { days: 3, xp: 15 },
              { days: 7, xp: 25 },
              { days: 14, xp: 35 },
              { days: 30, xp: 50 },
            ].map(({ days, xp }) => (
              <Badge 
                key={days} 
                variant="outline" 
                className={cn(
                  "text-xs",
                  streak >= days ? "bg-accent/10 text-accent border-accent/20" : "opacity-50"
                )}
              >
                {days}+ days: {xp} XP/day
                {streak >= days && <CheckCircle2 className="ml-1 h-3 w-3" />}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
