import Link from 'next/link'
import { MainNavbar } from '@/components/main-navbar'
import { MainFooter } from '@/components/main-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Zap,
  Target,
  Shield,
  Globe,
  Wallet,
  Users,
  TrendingUp,
  Layers,
  Award,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Lightbulb,
  Network,
  Lock,
  Coins,
  Star,
  Rocket,
} from 'lucide-react'

export const metadata = {
  title: 'Whitepaper - ProofWork',
  description: 'Read the ProofWork whitepaper to understand our vision, technology, and roadmap for building the future of proof-based identity.',
}

const tableOfContents = [
  { id: 'abstract', title: 'Abstract', icon: BookOpen },
  { id: 'problem', title: 'The Problem', icon: Lightbulb },
  { id: 'solution', title: 'Our Solution', icon: Zap },
  { id: 'ecosystem', title: 'The Ecosystem', icon: Layers },
  { id: 'tokenomics', title: 'Token Economics', icon: Coins },
  { id: 'roadmap', title: 'Roadmap', icon: TrendingUp },
  { id: 'team', title: 'Team', icon: Users },
]

export default function WhitepaperPage() {
  return (
    <div className="relative min-h-screen bg-background">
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
              <FileText className="mr-2 h-4 w-4" />
              Documentation
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient-purple-orange">ProofWork</span>{' '}
              <span className="text-foreground">Whitepaper</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              A comprehensive guide to understanding the ProofWork ecosystem, technology, and vision.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span>Version 1.0</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground" />
              <span>Last Updated: 2024</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          {/* Sidebar - Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <Card className="glass-card border-0 p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Table of Contents
                </h3>
                <nav className="space-y-2">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </a>
                  ))}
                </nav>
              </Card>
            </div>
          </aside>

          {/* Main Content */}
          <main className="space-y-16">
            {/* Abstract */}
            <section id="abstract" className="scroll-mt-24">
              <Card className="glass-card border-0 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Abstract</h2>
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    ProofWork is a decentralized proof-of-work identity network that enables individuals to build verifiable, portable reputations based on demonstrated abilities rather than claims. By completing real-world tasks and submitting verifiable proof, users earn rewards, accumulate reputation, and build a trusted digital identity that speaks louder than any resume or credential.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Our mission is to create a world where opportunities are distributed based on proven ability, not social capital or self-promotion. ProofWork bridges the gap between what people claim they can do and what they can actually demonstrate.
                  </p>
                </div>
              </Card>
            </section>

            {/* Problem */}
            <section id="problem" className="scroll-mt-24">
              <Card className="glass-card border-0 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/20">
                    <Lightbulb className="h-6 w-6 text-destructive" />
                  </div>
                  <h2 className="text-2xl font-bold">The Problem</h2>
                </div>
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    In today&apos;s digital economy, we face a fundamental verification problem:
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { title: 'Claims Without Proof', desc: 'Anyone can claim skills and experience without verification' },
                      { title: 'Credential Inflation', desc: 'Degrees and certifications often fail to indicate actual ability' },
                      { title: 'Trust Deficit', desc: 'No universal system to verify what someone can actually do' },
                      { title: 'Opportunity Inequality', desc: 'Those with better networks win over those with better skills' },
                    ].map((item, i) => (
                      <div key={i} className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                        <h4 className="font-semibold mb-2">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-lg font-semibold text-primary">
                    The world needs proof, not promises.
                  </p>
                </div>
              </Card>
            </section>

            {/* Solution */}
            <section id="solution" className="scroll-mt-24">
              <Card className="glass-card border-0 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/20">
                    <Zap className="h-6 w-6 text-success" />
                  </div>
                  <h2 className="text-2xl font-bold">Our Solution</h2>
                </div>
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    ProofWork introduces a paradigm shift in how we verify and showcase abilities:
                  </p>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {[
                      { icon: Target, title: 'Quest System', desc: 'Real-world tasks designed to verify specific skills and contributions' },
                      { icon: Shield, title: 'Proof Verification', desc: 'Every submission is verified through multi-layer validation' },
                      { icon: Award, title: 'Reputation Layer', desc: 'XP and badges that represent actual demonstrated ability' },
                      { icon: Network, title: 'Portable Identity', desc: 'Your proof of work travels with you across platforms' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/30">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 shrink-0">
                          <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">{item.title}</h4>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </section>

            {/* Ecosystem */}
            <section id="ecosystem" className="scroll-mt-24">
              <Card className="glass-card border-0 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                    <Layers className="h-6 w-6 text-accent" />
                  </div>
                  <h2 className="text-2xl font-bold">The Ecosystem</h2>
                </div>
                <div className="space-y-8">
                  <p className="text-muted-foreground leading-relaxed">
                    The ProofWork ecosystem consists of three interconnected layers:
                  </p>
                  
                  {/* Quest Engine */}
                  <div className="p-6 rounded-xl bg-muted/30 border border-primary/20">
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      Quest Engine
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      The quest engine powers all task creation, distribution, and verification:
                    </p>
                    <ul className="space-y-2">
                      {[
                        'Skill-based challenges across multiple categories',
                        'Difficulty levels from beginner to expert',
                        'Clear proof requirements for each quest',
                        'Multi-layer verification system',
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Reputation Layer */}
                  <div className="p-6 rounded-xl bg-muted/30 border border-accent/20">
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                      <Shield className="h-5 w-5 text-accent" />
                      Reputation Layer
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Your verified track record of demonstrated ability:
                    </p>
                    <ul className="space-y-2">
                      {[
                        'XP-based progression system',
                        'Achievement badges for milestones',
                        'Global leaderboard rankings',
                        'Verified work history',
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Rewards System */}
                  <div className="p-6 rounded-xl bg-muted/30 border border-chart-4/20">
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                      <Coins className="h-5 w-5 text-chart-4" />
                      Rewards System
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Every contribution earns real value:
                    </p>
                    <ul className="space-y-2">
                      {[
                        'XP rewards for each completed quest',
                        'Achievement badges with utility',
                        'Level-up rewards and bonuses',
                        'On-chain asset ownership',
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-chart-4 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </section>

            {/* Tokenomics */}
            <section id="tokenomics" className="scroll-mt-24">
              <Card className="glass-card border-0 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/20">
                    <Coins className="h-6 w-6 text-warning" />
                  </div>
                  <h2 className="text-2xl font-bold">Token Economics</h2>
                </div>
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    The ProofWork token ($PROOF) powers the ecosystem and aligns incentives across all participants.
                  </p>
                  
                  <div className="p-6 rounded-xl bg-muted/30">
                    <h3 className="font-bold mb-4">Token Utility</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        { icon: Award, title: 'Reward Distribution', desc: 'Earned for completing quests' },
                        { icon: Lock, title: 'Staking', desc: 'Stake to unlock premium features' },
                        { icon: Shield, title: 'Governance', desc: 'Vote on ecosystem decisions' },
                        { icon: Star, title: 'Access', desc: 'Unlock exclusive opportunities' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <item.icon className="h-5 w-5 text-warning shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">{item.title}</p>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Badge variant="outline" className="border-warning/30 text-warning">
                    Token details coming soon
                  </Badge>
                </div>
              </Card>
            </section>

            {/* Roadmap */}
            <section id="roadmap" className="scroll-mt-24">
              <Card className="glass-card border-0 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-5/20">
                    <TrendingUp className="h-6 w-6 text-chart-5" />
                  </div>
                  <h2 className="text-2xl font-bold">Roadmap</h2>
                </div>
                <div className="space-y-6">
                  {[
                    {
                      phase: 'Phase 1',
                      title: 'Foundation',
                      status: 'In Progress',
                      items: ['Platform development', 'Waitlist launch', 'Community building', 'Early access program'],
                    },
                    {
                      phase: 'Phase 2',
                      title: 'Launch',
                      status: 'Upcoming',
                      items: ['Public launch', 'Quest engine v1', 'Badge system', 'Leaderboard'],
                    },
                    {
                      phase: 'Phase 3',
                      title: 'Expansion',
                      status: 'Planned',
                      items: ['Web3 integration', 'Token launch', 'Partner integrations', 'Mobile app'],
                    },
                    {
                      phase: 'Phase 4',
                      title: 'Scale',
                      status: 'Future',
                      items: ['Global expansion', 'Enterprise features', 'DAO governance', 'Ecosystem fund'],
                    },
                  ].map((phase, i) => (
                    <div key={i} className="relative pl-8 pb-6 last:pb-0">
                      <div className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                        {i + 1}
                      </div>
                      {i < 3 && <div className="absolute left-3 top-6 w-px h-full bg-border" />}
                      <div className="ml-4">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-bold">{phase.phase}: {phase.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {phase.status}
                          </Badge>
                        </div>
                        <ul className="grid grid-cols-2 gap-2">
                          {phase.items.map((item, j) => (
                            <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </section>

            {/* Team */}
            <section id="team" className="scroll-mt-24">
              <Card className="glass-card border-0 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Team</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  ProofWork is built by a team of experienced entrepreneurs, engineers, and designers passionate about creating a more meritocratic world.
                </p>
                <Badge variant="outline">Team details coming soon</Badge>
              </Card>
            </section>

            {/* CTA */}
            <Card className="glass-card relative overflow-hidden border-0 p-8 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
              <div className="relative">
                <Rocket className="h-16 w-16 mx-auto mb-6 text-primary" />
                <h2 className="text-2xl font-bold mb-4">Ready to Build Your Proof?</h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Join thousands of builders who are proving their worth through real work.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent shadow-lg">
                    <Link href="/#waitlist">
                      Get Early Access
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/ecosystem">Explore Ecosystem</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </main>
        </div>
      </div>

      <MainFooter />
    </div>
  )
}
