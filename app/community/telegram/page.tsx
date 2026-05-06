import Link from 'next/link'
import { MainNavbar } from '@/components/main-navbar'
import { MainFooter } from '@/components/main-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Send,
  Users,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Bell,
  Zap,
  MessageCircle,
  Globe,
  Shield,
  Clock,
} from 'lucide-react'

export const metadata = {
  title: 'Telegram Community - ProofWork',
  description: 'Join the ProofWork Telegram group for quick updates and community discussions.',
}

const telegramStats = [
  { label: 'Members', value: '8,000+' },
  { label: 'Daily Active', value: '1,500+' },
  { label: 'Messages/Day', value: '500+' },
  { label: 'Languages', value: '10+' },
]

const features = [
  { icon: Zap, title: 'Instant Updates', desc: 'Real-time notifications for all announcements' },
  { icon: MessageCircle, title: 'Quick Support', desc: 'Fast responses from community moderators' },
  { icon: Globe, title: 'Global Community', desc: 'Connect with members from around the world' },
  { icon: Shield, title: 'Safe Environment', desc: 'Active moderation keeps discussions productive' },
]

export default function TelegramPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-[#0088CC]/20 animate-glow-pulse" />
        <div className="absolute -right-40 top-1/2 h-[700px] w-[700px] rounded-full bg-primary/15 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <MainNavbar />

      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#0088CC] to-[#229ED9] shadow-2xl shadow-[#0088CC]/30">
              <Send className="h-12 w-12 text-white" />
            </div>
            <Badge className="mb-6 border-[#0088CC]/30 bg-[#0088CC]/10 px-4 py-2 text-[#0088CC]">
              <Send className="mr-2 h-4 w-4" />
              Telegram Group
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-foreground">Join Us on</span>{' '}
              <span className="text-[#0088CC]">Telegram</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              Quick discussions, instant updates, and a vibrant community at your fingertips.
            </p>
            
            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {telegramStats.map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-muted/30">
                  <p className="text-2xl font-bold text-[#0088CC]">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button size="lg" asChild className="bg-gradient-to-r from-[#0088CC] to-[#229ED9] shadow-lg shadow-[#0088CC]/30 hover:shadow-[#0088CC]/50">
                <a href="https://t.me/proofwork" target="_blank" rel="noopener noreferrer">
                  Join Telegram Group
                  <ExternalLink className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Why <span className="text-[#0088CC]">Telegram?</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Fast, reliable, and always connected
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item, i) => (
              <Card key={i} className="glass-card border-0 p-6 text-center transition-all hover:scale-[1.02]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#0088CC]/20 mb-4">
                  <item.icon className="h-7 w-7 text-[#0088CC]" />
                </div>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Group Rules */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card className="glass-card border-0 p-8 sm:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Community <span className="text-[#0088CC]">Guidelines</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Help us maintain a positive and productive community
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                'Be respectful to all members',
                'No spam or self-promotion',
                'Stay on topic',
                'No financial advice',
                'Report issues to moderators',
                'Have fun and help others!',
              ].map((rule, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-muted/30">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0088CC]/20 text-[#0088CC] font-bold text-sm">
                    {i + 1}
                  </div>
                  <span>{rule}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button asChild className="bg-gradient-to-r from-[#0088CC] to-[#229ED9]">
                <a href="https://t.me/proofwork" target="_blank" rel="noopener noreferrer">
                  Join the Community
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <MainFooter />
    </div>
  )
}
