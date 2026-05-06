import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { WaitlistForm } from '@/components/waitlist-form'
import { MainNavbar } from '@/components/main-navbar'
import { MainFooter } from '@/components/main-footer'
import { AnimatedBackground } from '@/components/animated-background'
import { 
  Trophy, 
  Target, 
  Zap, 
  Users, 
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Globe,
  Shield,
  TrendingUp,
  Wallet,
  Gift,
  Star,
  Upload,
  Award,
  Layers,
  Share2,
  Lock,
  Rocket,
} from 'lucide-react'

export default async function LandingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="relative min-h-screen bg-black">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Main Content - Above Background */}
      <div className="relative" style={{ zIndex: 1 }}>
        {/* Navigation */}
        <MainNavbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left relative z-10">
              <div className="animate-float mb-6 inline-block">
                <Badge className="border-primary/20 bg-primary/5 px-4 py-2 text-primary backdrop-blur-sm">
                  <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                  Proof over promises
                </Badge>
              </div>
              
              <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-gradient-purple-orange animate-float-slow inline-block">Build Your</span>
                <br />
                <span className="text-foreground">Proof of Work</span>{' '}
                <span className="relative inline-block text-accent">
                  Identity
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
                </span>
              </h1>
              
              <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground lg:mx-0">
                Complete real tasks, earn rewards, and showcase{' '}
                <span className="text-primary font-semibold">verified proof</span>{' '}
                of what you can do.
              </p>
              
              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <Button 
                  size="lg" 
                  asChild 
                  className="group relative w-full overflow-hidden bg-gradient-to-r from-primary via-primary to-accent px-8 py-6 text-lg font-semibold shadow-2xl shadow-primary/20 transition-all hover:shadow-primary/40 sm:w-auto"
                >
                  <Link href="#waitlist">
                    <span className="relative z-10 flex items-center">
                      Get Early Access
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  asChild 
                  className="w-full border-border/30 bg-card/20 px-8 py-6 text-lg backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-card/40 sm:w-auto"
                >
                  <Link href="#waitlist">
                    Join Waitlist
                  </Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>Verified Proof</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe className="h-4 w-4 text-accent" />
                  <span>Borderless Access</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Wallet className="h-4 w-4 text-primary" />
                  <span>Web3 Ready</span>
                </div>
              </div>
            </div>

            {/* Right - 3D Graphics */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="relative h-[400px] w-[400px] sm:h-[450px] sm:w-[450px]">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/5 to-accent/5 blur-xl animate-pulse-ring" />
                
                {/* Outer rotating ring */}
                <div className="absolute inset-0 rounded-full border border-primary/20 animate-rotate-slow">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-primary shadow-lg shadow-primary/50" />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-accent shadow-lg shadow-accent/50" />
                </div>
                
                {/* Second ring */}
                <div className="absolute inset-8 rounded-full border border-accent/15 animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }}>
                  <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-3 w-3 rounded-full bg-chart-4 shadow-lg shadow-chart-4/50" />
                </div>
                
                {/* Third ring */}
                <div className="absolute inset-16 rounded-full border border-primary/10 animate-rotate-slow" style={{ animationDuration: '30s' }} />
                
                {/* Inner glow */}
                <div className="absolute inset-24 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 animate-pulse-ring backdrop-blur-sm" />
                
                {/* Center orb */}
                <div className="absolute inset-32 rounded-full bg-gradient-to-br from-primary via-chart-4 to-accent animate-scale-pulse shadow-2xl shadow-primary/30">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tl from-transparent via-white/10 to-white/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="h-14 w-14 text-white drop-shadow-2xl animate-float" />
                  </div>
                </div>
                
                {/* Orbiting elements */}
                <div className="absolute inset-0 animate-orbit">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl glass-card shadow-xl animate-float-3d">
                      <Target className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                </div>
                
                <div className="absolute inset-0 animate-orbit" style={{ animationDelay: '-5s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl glass-card shadow-xl animate-float-3d">
                      <Trophy className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                </div>
                
                <div className="absolute inset-0 animate-orbit" style={{ animationDelay: '-10s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl glass-card shadow-xl animate-float-3d">
                      <CheckCircle2 className="h-6 w-6 text-chart-4" />
                    </div>
                  </div>
                </div>

                {/* Floating notification cards */}
                <div className="absolute -left-4 top-1/3 animate-float" style={{ animationDelay: '1s' }}>
                  <Card className="glass-card p-3 shadow-xl border-primary/20">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Star className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground">+250 XP</p>
                        <p className="text-[10px] text-muted-foreground">Quest Complete</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="absolute -right-2 bottom-1/3 animate-float" style={{ animationDelay: '2s' }}>
                  <Card className="glass-card p-3 shadow-xl border-accent/20">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent/20 to-chart-3/20 flex items-center justify-center">
                        <Award className="h-4 w-4 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground">Level Up!</p>
                        <p className="text-[10px] text-muted-foreground">Level 12</p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Particles */}
                <div className="absolute top-12 right-12 h-2 w-2 rounded-full bg-primary/60 animate-float shadow-lg shadow-primary/30" style={{ animationDelay: '0.5s' }} />
                <div className="absolute bottom-20 left-10 h-1.5 w-1.5 rounded-full bg-accent/60 animate-float shadow-lg shadow-accent/30" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/3 right-6 h-1.5 w-1.5 rounded-full bg-chart-4/60 animate-float shadow-lg shadow-chart-4/30" style={{ animationDelay: '1.5s' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-6 border-destructive/20 bg-destructive/5 px-4 py-2 text-destructive">
              The Problem
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Claims are everywhere.{' '}
              <span className="text-gradient-purple-orange">Proof is rare.</span>
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                { text: "Anyone can say they're skilled", icon: Users, desc: 'Empty promises flood the market' },
                { text: 'Real ability is hard to verify', icon: Shield, desc: 'No trusted way to prove skills' },
                { text: 'Opportunities go to the loudest', icon: TrendingUp, desc: 'Not the most qualified' },
              ].map((item, i) => (
                <Card key={i} className="glass-card border-0 p-6 transition-all">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-destructive/10 mb-4">
                    <item.icon className="h-7 w-7 text-destructive" />
                  </div>
                  <p className="font-semibold text-foreground mb-2">{item.text}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              ))}
            </div>
            <p className="mt-10 text-xl text-primary font-bold animate-float">
              The world needs proof, not promises.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="relative border-t border-border/10 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <Badge className="mb-6 border-success/20 bg-success/5 px-4 py-2 text-success">
              The Solution
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Show what you can{' '}
              <span className="text-gradient-purple-orange">actually do</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A platform where your work speaks for itself
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Complete real-world tasks', desc: 'Meaningful challenges that matter', icon: Target, gradient: 'from-primary to-chart-4' },
              { title: 'Submit proof of your output', desc: 'Verifiable evidence of work done', icon: Upload, gradient: 'from-accent to-chart-3' },
              { title: 'Earn rewards and reputation', desc: 'Get recognized for your skills', icon: Award, gradient: 'from-chart-4 to-primary' },
              { title: 'Build a trusted identity', desc: 'Your work history, verified', icon: Shield, gradient: 'from-chart-5 to-accent' },
            ].map((item, i) => (
              <Card key={i} className="glass-card group relative overflow-hidden rounded-2xl border-0 transition-all">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 transition-opacity group-hover:opacity-5`} />
                <CardContent className="relative p-6 text-center">
                  <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg mb-4 transition-transform group-hover:scale-110`}>
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <p className="font-bold text-lg">{item.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              <span className="text-gradient-purple-orange">How It Works</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Four simple steps to build your proof of work identity
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: '01', title: 'Pick a Task', desc: 'Choose from real challenges across different categories', icon: Target, gradient: 'from-primary to-chart-4' },
                { step: '02', title: 'Do the Work', desc: 'Complete the task using your skills', icon: Layers, gradient: 'from-chart-4 to-accent' },
                { step: '03', title: 'Submit Proof', desc: 'Upload links, files, or screenshots', icon: Upload, gradient: 'from-accent to-chart-3' },
                { step: '04', title: 'Earn & Grow', desc: 'Get rewards, level up, and unlock opportunities', icon: TrendingUp, gradient: 'from-chart-3 to-primary' },
              ].map((item, i) => (
                <div key={i} className="relative">
                  <Card className="glass-card group relative overflow-hidden rounded-2xl border-0 transition-all">
                    <CardContent className="relative p-8 text-center">
                      <span className="text-6xl font-bold text-muted/10">{item.step}</span>
                      <div className={`mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg transition-transform group-hover:scale-110`}>
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative border-t border-border/10 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              <span className="text-gradient-purple-orange">Features</span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Earn While You Learn', desc: 'Turn your time into rewards', icon: Rocket, gradient: 'from-primary to-accent' },
              { title: 'Proof-Based Identity', desc: 'Everything you do is verifiable', icon: Lock, gradient: 'from-accent to-chart-3' },
              { title: 'Borderless Access', desc: 'Participate from anywhere', icon: Globe, gradient: 'from-chart-4 to-primary' },
              { title: 'Skill Growth', desc: 'Level up through real work', icon: TrendingUp, gradient: 'from-chart-3 to-accent' },
            ].map((item, i) => (
              <Card key={i} className="glass-card group relative overflow-hidden rounded-2xl border-0 p-6 transition-all">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg mb-4 transition-transform group-hover:scale-110`}>
                  <item.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Early Access */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Card className="glass-card relative overflow-hidden rounded-3xl border-0 p-8 sm:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
            <div className="relative grid gap-8 lg:grid-cols-2 items-center">
              <div>
                <Badge className="mb-4 border-accent/20 bg-accent/5 text-accent">Limited Access</Badge>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Early users earn the most
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Be among the first to join and unlock maximum rewards.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Limited early access spots',
                    'Higher reward allocation',
                    'Exclusive leaderboard benefits',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-primary font-semibold">
                  Start early. Stay ahead.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
                  <Card className="relative glass-card p-6 rounded-2xl border-primary/20">
                    <div className="text-center">
                      <Gift className="h-16 w-16 text-accent mx-auto mb-4" />
                      <p className="text-4xl font-bold text-foreground">500+</p>
                      <p className="text-muted-foreground">XP Bonus for early adopters</p>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Web3 Section */}
      <section className="relative border-t border-border/10 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-6 border-chart-4/20 bg-chart-4/5 text-chart-4">Web3 Native</Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Built for the next generation of the internet
              </h2>
              <div className="mt-8 space-y-4">
                {[
                  { icon: Wallet, text: 'Connect your wallet', desc: 'Link your Web3 identity' },
                  { icon: Shield, text: 'Own your reputation', desc: 'Portable and verifiable' },
                  { icon: Gift, text: 'Earn on-chain rewards', desc: 'Real value for real work' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-4/10 flex-shrink-0">
                      <item.icon className="h-5 w-5 text-chart-4" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.text}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative h-[300px] w-[300px]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-chart-4/10 to-primary/10 animate-pulse-ring" />
                <div className="absolute inset-4 rounded-full border border-chart-4/20 animate-rotate-slow" />
                <div className="absolute inset-12 rounded-full border border-primary/20 animate-rotate-slow" style={{ animationDirection: 'reverse' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass-card rounded-2xl p-6 border-chart-4/20">
                    <Wallet className="h-16 w-16 text-chart-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Section */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <Share2 className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Move up the list
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Invite others and unlock faster access
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Card className="glass-card p-4 rounded-xl border-primary/20">
              <p className="text-2xl font-bold text-primary">+50</p>
              <p className="text-xs text-muted-foreground">spots per referral</p>
            </Card>
            <Card className="glass-card p-4 rounded-xl border-accent/20">
              <p className="text-2xl font-bold text-accent">5x</p>
              <p className="text-xs text-muted-foreground">bonus multiplier</p>
            </Card>
            <Card className="glass-card p-4 rounded-xl border-chart-4/20">
              <p className="text-2xl font-bold text-chart-4">VIP</p>
              <p className="text-xs text-muted-foreground">early access tier</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="relative border-t border-border/10 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Join the future of work
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Get early access and start building your proof of work identity
            </p>
          </div>
          
          <Card className="glass-card overflow-hidden rounded-2xl border-primary/20 p-8">
            <WaitlistForm />
          </Card>
        </div>
      </section>

        {/* Footer */}
        <MainFooter />
      </div>
    </div>
  )
}
