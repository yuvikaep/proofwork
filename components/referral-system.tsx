'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users, 
  Copy, 
  Check, 
  Gift, 
  Share2, 
  Trophy,
  Zap,
  Twitter,
  MessageCircle,
  Mail,
  ArrowRight,
  Sparkles,
  UserPlus
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { Referral, Profile } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ReferralSystemProps {
  userId: string
  referralCode: string
  totalReferrals: number
}

const REFERRAL_TIERS = [
  { count: 1, xp: 100, label: 'First Referral', icon: UserPlus },
  { count: 5, xp: 250, label: '5 Referrals', icon: Users },
  { count: 10, xp: 500, label: '10 Referrals', icon: Trophy },
  { count: 25, xp: 1000, label: '25 Referrals', icon: Sparkles },
]

export function ReferralSystem({ userId, referralCode, totalReferrals }: ReferralSystemProps) {
  const [referrals, setReferrals] = useState<(Referral & { referred?: Profile })[]>([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const referralLink = typeof window !== 'undefined' 
    ? `${window.location.origin}?ref=${referralCode}` 
    : ''

  useEffect(() => {
    fetchReferrals()
  }, [userId])

  async function fetchReferrals() {
    const supabase = createClient()
    
    const { data } = await supabase
      .from('referrals')
      .select(`
        *,
        referred:profiles!referrals_referred_id_fkey(id, display_name, avatar_url, total_xp, level)
      `)
      .eq('referrer_id', userId)
      .order('created_at', { ascending: false })

    setReferrals(data || [])
    setLoading(false)
  }

  async function copyCode() {
    await navigator.clipboard.writeText(referralCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function copyLink() {
    await navigator.clipboard.writeText(referralLink)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  function shareOnTwitter() {
    const text = `Join me on ProofWork and build your proof of work identity! Use my referral code: ${referralCode}`
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(referralLink)}`
    window.open(url, '_blank')
  }

  function shareOnTelegram() {
    const text = `Join me on ProofWork and build your proof of work identity! Use my referral code: ${referralCode}`
    const url = `https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  function shareByEmail() {
    const subject = 'Join me on ProofWork!'
    const body = `Hey!\n\nI've been using ProofWork to build my proof of work identity. You should join too!\n\nUse my referral code: ${referralCode}\n\nOr click here: ${referralLink}`
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const completedReferrals = referrals.filter(r => r.status === 'completed').length
  const pendingReferrals = referrals.filter(r => r.status === 'pending' || r.status === 'signed_up').length
  const totalXPEarned = referrals.reduce((sum, r) => sum + r.xp_earned, 0)

  const currentTier = REFERRAL_TIERS.filter(t => totalReferrals >= t.count).pop()
  const nextTier = REFERRAL_TIERS.find(t => totalReferrals < t.count)

  return (
    <div className="space-y-6">
      {/* Referral Code Card */}
      <Card className="glass-card border-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
              <Share2 className="h-5 w-5 text-white" />
            </div>
            Invite Friends & Earn
          </CardTitle>
          <CardDescription>
            Share your referral code and earn 100 XP for each friend who joins and completes onboarding
          </CardDescription>
        </CardHeader>
        <CardContent className="relative space-y-6">
          {/* Referral Code */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Your Referral Code</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input 
                  value={referralCode} 
                  readOnly 
                  className="font-mono text-lg font-bold tracking-widest bg-muted/50 text-center pr-12"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                  onClick={copyCode}
                >
                  {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>

          {/* Referral Link */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Your Referral Link</label>
            <div className="flex gap-2">
              <Input 
                value={referralLink} 
                readOnly 
                className="text-sm bg-muted/50 truncate"
              />
              <Button
                variant="outline"
                onClick={copyLink}
                className="shrink-0"
              >
                {copiedLink ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                <span className="ml-2">{copiedLink ? 'Copied!' : 'Copy'}</span>
              </Button>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Share via</label>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                onClick={shareOnTwitter}
                className="bg-[#1DA1F2]/10 border-[#1DA1F2]/30 hover:bg-[#1DA1F2]/20"
              >
                <Twitter className="h-4 w-4 mr-2 text-[#1DA1F2]" />
                Twitter
              </Button>
              <Button
                variant="outline"
                onClick={shareOnTelegram}
                className="bg-[#0088cc]/10 border-[#0088cc]/30 hover:bg-[#0088cc]/20"
              >
                <MessageCircle className="h-4 w-4 mr-2 text-[#0088cc]" />
                Telegram
              </Button>
              <Button
                variant="outline"
                onClick={shareByEmail}
                className="bg-muted/50"
              >
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Referrals</p>
                <p className="text-3xl font-bold">{totalReferrals}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold">{pendingReferrals}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-400">
                <UserPlus className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">XP Earned</p>
                <p className="text-3xl font-bold text-gradient-purple-orange">{totalXPEarned}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-400">
                <Zap className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referral Tiers */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-accent" />
            Referral Rewards
          </CardTitle>
          <CardDescription>
            Unlock bonus rewards as you refer more friends
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REFERRAL_TIERS.map((tier) => {
              const Icon = tier.icon
              const isUnlocked = totalReferrals >= tier.count
              const isCurrent = currentTier?.count === tier.count
              
              return (
                <div
                  key={tier.count}
                  className={cn(
                    "relative p-4 rounded-xl border transition-all",
                    isUnlocked 
                      ? "bg-gradient-to-br from-primary/20 to-accent/20 border-primary/30" 
                      : "bg-muted/30 border-muted"
                  )}
                >
                  {isCurrent && (
                    <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-primary to-accent text-white">
                      Current
                    </Badge>
                  )}
                  <div className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl mb-3",
                    isUnlocked 
                      ? "bg-gradient-to-br from-primary to-accent" 
                      : "bg-muted"
                  )}>
                    <Icon className={cn("h-6 w-6", isUnlocked ? "text-white" : "text-muted-foreground")} />
                  </div>
                  <h4 className={cn("font-semibold", !isUnlocked && "text-muted-foreground")}>
                    {tier.label}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {tier.count} {tier.count === 1 ? 'referral' : 'referrals'}
                  </p>
                  <div className="mt-2 flex items-center gap-1">
                    <Gift className={cn("h-4 w-4", isUnlocked ? "text-accent" : "text-muted-foreground")} />
                    <span className={cn("text-sm font-medium", isUnlocked ? "text-accent" : "text-muted-foreground")}>
                      +{tier.xp} XP Bonus
                    </span>
                  </div>
                  {isUnlocked && (
                    <Badge variant="secondary" className="mt-2 bg-green-500/10 text-green-400">
                      <Check className="mr-1 h-3 w-3" /> Unlocked
                    </Badge>
                  )}
                </div>
              )
            })}
          </div>
          
          {nextTier && (
            <div className="mt-6 p-4 rounded-xl bg-muted/30 border border-dashed border-muted-foreground/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-medium">Next Milestone: {nextTier.label}</p>
                    <p className="text-sm text-muted-foreground">
                      {nextTier.count - totalReferrals} more referral{nextTier.count - totalReferrals !== 1 ? 's' : ''} to unlock
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="text-accent border-accent">
                  +{nextTier.xp} XP
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Referrals */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Your Referrals
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : referrals.length > 0 ? (
            <div className="space-y-3">
              {referrals.map((referral) => (
                <div 
                  key={referral.id} 
                  className="flex items-center justify-between p-4 rounded-xl bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full",
                      referral.status === 'completed' ? "bg-green-500/20" :
                      referral.status === 'signed_up' ? "bg-yellow-500/20" :
                      "bg-muted"
                    )}>
                      <UserPlus className={cn(
                        "h-5 w-5",
                        referral.status === 'completed' ? "text-green-500" :
                        referral.status === 'signed_up' ? "text-yellow-500" :
                        "text-muted-foreground"
                      )} />
                    </div>
                    <div>
                      <p className="font-medium">
                        {referral.referred?.display_name || referral.referred_email || 'Pending User'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(referral.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className={cn(
                      referral.status === 'completed' ? "bg-green-500/10 text-green-400" :
                      referral.status === 'signed_up' ? "bg-yellow-500/10 text-yellow-400" :
                      "bg-muted text-muted-foreground"
                    )}>
                      {referral.status === 'completed' ? 'Completed' :
                       referral.status === 'signed_up' ? 'Signed Up' :
                       'Pending'}
                    </Badge>
                    {referral.xp_earned > 0 && (
                      <Badge className="bg-accent/10 text-accent">
                        +{referral.xp_earned} XP
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mx-auto mb-4">
                <Users className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">No referrals yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Share your code to start earning!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
