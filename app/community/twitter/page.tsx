import Link from 'next/link'
import { MainNavbar } from '@/components/main-navbar'
import { MainFooter } from '@/components/main-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Twitter,
  Users,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Heart,
  Repeat2,
  MessageSquare,
  Bell,
  Zap,
  Gift,
  TrendingUp,
} from 'lucide-react'

export const metadata = {
  title: 'Twitter Community - ProofWork',
  description: 'Follow ProofWork on Twitter for the latest updates, insights, and community highlights.',
}

const twitterStats = [
  { label: 'Followers', value: '12,000+' },
  { label: 'Tweets', value: '2,500+' },
  { label: 'Avg. Engagement', value: '5%+' },
  { label: 'Daily Posts', value: '3-5' },
]

const contentTypes = [
  { icon: Sparkles, title: 'Product Updates', desc: 'Be the first to know about new features' },
  { icon: Users, title: 'Community Spotlights', desc: 'Celebrating our top contributors' },
  { icon: Gift, title: 'Giveaways', desc: 'Exclusive rewards for engaged followers' },
  { icon: TrendingUp, title: 'Alpha Insights', desc: 'Early hints about upcoming developments' },
]

export default function TwitterPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-[#1DA1F2]/20 animate-glow-pulse" />
        <div className="absolute -right-40 top-1/2 h-[700px] w-[700px] rounded-full bg-primary/15 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <MainNavbar />

      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#1DA1F2] to-[#14171A] shadow-2xl shadow-[#1DA1F2]/30">
              <Twitter className="h-12 w-12 text-white" />
            </div>
            <Badge className="mb-6 border-[#1DA1F2]/30 bg-[#1DA1F2]/10 px-4 py-2 text-[#1DA1F2]">
              <Twitter className="mr-2 h-4 w-4" />
              Twitter / X
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-foreground">Follow Us on</span>{' '}
              <span className="text-[#1DA1F2]">Twitter</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              Stay updated with the latest news, join conversations, and engage with our community.
            </p>
            
            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {twitterStats.map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-muted/30">
                  <p className="text-2xl font-bold text-[#1DA1F2]">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button size="lg" asChild className="bg-gradient-to-r from-[#1DA1F2] to-[#0d8bd9] shadow-lg shadow-[#1DA1F2]/30 hover:shadow-[#1DA1F2]/50">
                <a href="https://twitter.com/proofwork" target="_blank" rel="noopener noreferrer">
                  Follow @ProofWork
                  <ExternalLink className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Types */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              What We <span className="text-[#1DA1F2]">Share</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Valuable content for our community
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contentTypes.map((item, i) => (
              <Card key={i} className="glass-card border-0 p-6 text-center transition-all hover:scale-[1.02]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#1DA1F2]/20 mb-4">
                  <item.icon className="h-7 w-7 text-[#1DA1F2]" />
                </div>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Card className="glass-card border-0 p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Engage & <span className="text-[#1DA1F2]">Earn</span>
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Active Twitter engagement can earn you rewards and recognition in the ProofWork ecosystem.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-xl bg-muted/30">
                    <Heart className="h-8 w-8 mx-auto text-pink-500 mb-2" />
                    <p className="text-sm font-medium">Like</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted/30">
                    <Repeat2 className="h-8 w-8 mx-auto text-green-500 mb-2" />
                    <p className="text-sm font-medium">Retweet</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted/30">
                    <MessageSquare className="h-8 w-8 mx-auto text-[#1DA1F2] mb-2" />
                    <p className="text-sm font-medium">Reply</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Bell, title: 'Turn on Notifications', desc: 'Never miss an update or opportunity' },
                  { icon: Zap, title: 'Engage Regularly', desc: 'Consistent engagement builds your reputation' },
                  { icon: Gift, title: 'Win Rewards', desc: 'Participate in giveaways and contests' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/30">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1DA1F2]/20">
                      <item.icon className="h-5 w-5 text-[#1DA1F2]" />
                    </div>
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <MainFooter />
    </div>
  )
}
