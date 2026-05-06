import Link from 'next/link'
import { MainNavbar } from '@/components/main-navbar'
import { MainFooter } from '@/components/main-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Zap,
  Target,
  Upload,
  Award,
  Trophy,
  Users,
  Shield,
  Globe,
  Wallet,
  TrendingUp,
  Layers,
  CheckCircle2,
  ArrowRight,
  Star,
  Coins,
  BadgeCheck,
  Network,
  Lock,
  Rocket,
  Crown,
  Sparkles,
} from 'lucide-react'

export const metadata = {
  title: 'Ecosystem - ProofWork',
  description: 'Explore the ProofWork ecosystem - a proof of work network where you earn, prove, and grow your digital identity.',
}

export default function EcosystemPage() {
  return (
    <div className="relative min-h-screen bg-background">
      {/* Animated Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-primary/20 animate-glow-pulse" />
        <div className="absolute -right-40 top-1/2 h-[700px] w-[700px] rounded-full bg-accent/15 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <MainNavbar />

      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-6 border-primary/30 bg-primary/10 px-4 py-2 text-primary">
              <Layers className="mr-2 h-4 w-4" />
              The Ecosystem
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient-purple-orange">Proof of Work</span>{' '}
              <span className="text-foreground">Network</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              A complete ecosystem designed to verify skills, reward contributions, and build trusted digital identities.
            </p>
          </div>
        </div>
      </section>

      {/* Core Components */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              <span className="text-gradient-purple-orange">Core Components</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Three pillars that power the ProofWork ecosystem
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Quest Engine',
                desc: 'Real-world tasks across multiple categories. Each quest is designed to verify specific skills and contributions.',
                icon: Target,
                gradient: 'from-primary to-chart-4',
                features: ['Skill-based challenges', 'Multiple categories', 'Difficulty levels', 'Proof requirements'],
              },
              {
                title: 'Reputation Layer',
                desc: 'Your verified track record of completed work. Build a trusted identity that speaks louder than words.',
                icon: Shield,
                gradient: 'from-accent to-chart-3',
                features: ['XP-based leveling', 'Badge system', 'Leaderboard ranking', 'Verified history'],
              },
              {
                title: 'Rewards System',
                desc: 'Earn for every contribution. From XP and badges to on-chain rewards - your work has real value.',
                icon: Coins,
                gradient: 'from-chart-4 to-primary',
                features: ['XP earnings', 'Achievement badges', 'Level rewards', 'On-chain assets'],
              },
            ].map((item, i) => (
              <Card key={i} className="glass-card group overflow-hidden border-0 transition-all hover:scale-[1.02]">
                <div className={`h-2 bg-gradient-to-r ${item.gradient}`} />
                <CardContent className="p-8">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg mb-6 transition-transform group-hover:scale-110`}>
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground mb-6">{item.desc}</p>
                  <ul className="space-y-2">
                    {item.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quest Categories */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Quest <span className="text-gradient-purple-orange">Categories</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Diverse challenges to match your skills and interests
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { name: 'Onboarding', icon: Rocket, color: 'primary', xp: '10-50 XP' },
              { name: 'Social', icon: Users, color: 'accent', xp: '15-75 XP' },
              { name: 'Skill', icon: Zap, color: 'chart-4', xp: '30-100 XP' },
              { name: 'Growth', icon: TrendingUp, color: 'success', xp: '25-80 XP' },
              { name: 'Web3', icon: Wallet, color: 'chart-5', xp: '30-150 XP' },
            ].map((cat, i) => (
              <Card key={i} className="glass-card border-0 p-6 text-center transition-all hover:scale-[1.02]">
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-${cat.color}/20 mb-4`}>
                  <cat.icon className={`h-7 w-7 text-${cat.color}`} />
                </div>
                <h3 className="font-bold text-lg">{cat.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{cat.xp}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leveling System */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-6 border-accent/30 bg-accent/10 px-4 py-2 text-accent">
                <TrendingUp className="mr-2 h-4 w-4" />
                Progression System
              </Badge>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Level Up Your{' '}
                <span className="text-gradient-purple-orange">Identity</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Every completed quest earns you XP. Accumulate XP to level up, unlock new badges, and climb the leaderboard.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { level: 'Newcomer', range: 'Level 1-5', xp: '0-500 XP', color: 'muted' },
                  { level: 'Contributor', range: 'Level 6-15', xp: '501-2,000 XP', color: 'primary' },
                  { level: 'Expert', range: 'Level 16-30', xp: '2,001-5,000 XP', color: 'accent' },
                  { level: 'Master', range: 'Level 31+', xp: '5,001+ XP', color: 'warning' },
                ].map((tier, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-muted/30">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-${tier.color}/20`}>
                      <Crown className={`h-6 w-6 text-${tier.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold">{tier.level}</p>
                      <p className="text-sm text-muted-foreground">{tier.range}</p>
                    </div>
                    <Badge variant="outline">{tier.xp}</Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[400px] flex items-center justify-center">
                {/* Level rings */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-muted/30 animate-rotate-slow" />
                <div className="absolute inset-8 rounded-full border border-primary/30 animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
                <div className="absolute inset-16 rounded-full border border-accent/30 animate-rotate-slow" style={{ animationDuration: '30s' }} />
                
                {/* Center */}
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-2xl shadow-primary/30">
                  <div className="text-center text-white">
                    <Star className="h-12 w-12 mx-auto mb-2" />
                    <p className="font-bold text-xl">Level Up</p>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute top-8 right-16 animate-float">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-chart-3 shadow-lg">
                    <BadgeCheck className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-12 left-12 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-chart-4 shadow-lg">
                    <Trophy className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Badge System */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Achievement <span className="text-gradient-purple-orange">Badges</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Collect badges that prove your accomplishments
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Early Adopter', desc: 'Join during early access', icon: Rocket, gradient: 'from-primary to-accent' },
              { name: 'First Steps', desc: 'Complete your first quest', icon: Sparkles, gradient: 'from-accent to-chart-3' },
              { name: 'Social Butterfly', desc: 'Connect all social accounts', icon: Users, gradient: 'from-chart-4 to-primary' },
              { name: 'Web3 Pioneer', desc: 'Connect your wallet', icon: Wallet, gradient: 'from-chart-5 to-accent' },
              { name: 'Rising Star', desc: 'Reach Level 5', icon: Star, gradient: 'from-warning to-accent' },
              { name: 'Centurion', desc: 'Earn 100 XP', icon: Award, gradient: 'from-primary to-chart-4' },
              { name: 'Expert', desc: 'Reach Level 10', icon: Crown, gradient: 'from-accent to-primary' },
              { name: 'Streak Master', desc: '7-day completion streak', icon: Zap, gradient: 'from-chart-3 to-accent' },
            ].map((badge, i) => (
              <Card key={i} className="glass-card group overflow-hidden border-0 p-6 text-center transition-all hover:scale-[1.02]">
                <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${badge.gradient} shadow-lg mb-4 transition-transform group-hover:scale-110`}>
                  <badge.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold">{badge.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{badge.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Web3 Integration */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Card className="glass-card relative overflow-hidden border-0 p-8 sm:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            <div className="relative grid gap-8 lg:grid-cols-2 items-center">
              <div>
                <Badge className="mb-6 border-primary/30 bg-primary/10 px-4 py-2 text-primary">
                  <Globe className="mr-2 h-4 w-4" />
                  Web3 Native
                </Badge>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Own Your{' '}
                  <span className="text-gradient-purple-orange">Reputation</span>
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Your proof of work identity is truly yours. Connect your wallet to unlock on-chain features and take ownership of your reputation.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Connect any Web3 wallet',
                    'On-chain reputation storage',
                    'Portable identity across platforms',
                    'Token-gated opportunities',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="h-64 w-64 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 animate-pulse-ring" />
                  <div className="absolute inset-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl">
                    <Network className="h-20 w-20 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to Join the{' '}
            <span className="text-gradient-purple-orange">Ecosystem?</span>
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Start building your proof of work identity today
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/25">
              <Link href="/#waitlist">
                Get Early Access
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/whitepaper">Read Whitepaper</Link>
            </Button>
          </div>
        </div>
      </section>

      <MainFooter />
    </div>
  )
}
