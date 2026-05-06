import Link from 'next/link'
import { MainNavbar } from '@/components/main-navbar'
import { MainFooter } from '@/components/main-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Users,
  MessageCircle,
  Twitter,
  Send,
  Globe,
  Heart,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Trophy,
  Star,
  Zap,
  Calendar,
  Megaphone,
  HandshakeIcon,
  Gift,
} from 'lucide-react'

export const metadata = {
  title: 'Community - ProofWork',
  description: 'Join the ProofWork community - connect with fellow builders, share your journey, and grow together.',
}

const communityPlatforms = [
  {
    name: 'Discord',
    desc: 'Join our Discord server for real-time discussions, support, and community events.',
    icon: MessageCircle,
    href: 'https://discord.gg/proofwork',
    members: '5,000+',
    gradient: 'from-[#5865F2] to-[#7289DA]',
    features: ['Live chat', 'Support channels', 'Community events', 'Exclusive announcements'],
  },
  {
    name: 'Twitter',
    desc: 'Follow us on Twitter for the latest updates, insights, and community highlights.',
    icon: Twitter,
    href: 'https://twitter.com/proofwork',
    members: '12,000+',
    gradient: 'from-[#1DA1F2] to-[#14171A]',
    features: ['Daily updates', 'Community spotlights', 'Alpha leaks', 'Engagement rewards'],
  },
  {
    name: 'Telegram',
    desc: 'Join our Telegram group for quick updates and community discussions.',
    icon: Send,
    href: 'https://t.me/proofwork',
    members: '8,000+',
    gradient: 'from-[#0088CC] to-[#229ED9]',
    features: ['Instant notifications', 'Group discussions', 'Quick support', 'Community polls'],
  },
]

const communityValues = [
  {
    title: 'Proof Over Promises',
    desc: 'We value demonstrated ability over empty claims. Show what you can do.',
    icon: Zap,
  },
  {
    title: 'Collaboration',
    desc: 'We grow together. Help others succeed and celebrate community wins.',
    icon: HandshakeIcon,
  },
  {
    title: 'Transparency',
    desc: 'Open communication, honest feedback, and clear expectations.',
    icon: Globe,
  },
  {
    title: 'Innovation',
    desc: 'We embrace new ideas and push the boundaries of what is possible.',
    icon: Sparkles,
  },
]

const upcomingEvents = [
  {
    title: 'Community AMA',
    date: 'Weekly Thursdays',
    desc: 'Ask the team anything - live Q&A sessions',
    icon: Megaphone,
  },
  {
    title: 'Quest Challenges',
    date: 'Bi-weekly',
    desc: 'Special community challenges with bonus rewards',
    icon: Trophy,
  },
  {
    title: 'Builder Showcase',
    date: 'Monthly',
    desc: 'Spotlight on top community contributors',
    icon: Star,
  },
]

export default function CommunityPage() {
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
              <Users className="mr-2 h-4 w-4" />
              Community Hub
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-foreground">Join the</span>{' '}
              <span className="text-gradient-purple-orange">Movement</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              Connect with thousands of builders, creators, and doers who are proving their worth through real work.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-5 w-5 text-primary" />
                <span className="font-semibold">25,000+ Members</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Globe className="h-5 w-5 text-accent" />
                <span className="font-semibold">100+ Countries</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Heart className="h-5 w-5 text-destructive" />
                <span className="font-semibold">Active Daily</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Platforms */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Connect <span className="text-gradient-purple-orange">With Us</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Choose your preferred platform and join the conversation
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {communityPlatforms.map((platform, i) => (
              <Card key={i} className="glass-card group overflow-hidden border-0 transition-all hover:scale-[1.02]">
                <div className={`h-2 bg-gradient-to-r ${platform.gradient}`} />
                <CardContent className="p-8">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${platform.gradient} shadow-lg mb-6 transition-transform group-hover:scale-110`}>
                    <platform.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold">{platform.name}</h3>
                    <Badge variant="outline" className="text-xs">{platform.members}</Badge>
                  </div>
                  <p className="text-muted-foreground mb-6">{platform.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {platform.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className={`w-full bg-gradient-to-r ${platform.gradient}`}>
                    <a href={platform.href} target="_blank" rel="noopener noreferrer">
                      Join {platform.name}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Values */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Our <span className="text-gradient-purple-orange">Values</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              The principles that guide our community
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {communityValues.map((value, i) => (
              <Card key={i} className="glass-card border-0 p-6 text-center transition-all hover:scale-[1.02]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Events */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-6 border-accent/30 bg-accent/10 px-4 py-2 text-accent">
                <Calendar className="mr-2 h-4 w-4" />
                Events & Activities
              </Badge>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Join Our{' '}
                <span className="text-gradient-purple-orange">Events</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Regular events to keep you engaged and help you grow within the community.
              </p>
              <div className="mt-8 space-y-4">
                {upcomingEvents.map((event, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/30 transition-all hover:bg-muted/50">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
                      <event.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold">{event.title}</p>
                      <p className="text-sm text-primary">{event.date}</p>
                      <p className="text-sm text-muted-foreground mt-1">{event.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="glass-card border-0 p-8">
              <div className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-xl mb-6">
                  <Gift className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Community Rewards</h3>
                <p className="text-muted-foreground mb-6">
                  Active community members earn exclusive rewards, early access to features, and special recognition.
                </p>
                <ul className="text-left space-y-3 mb-8">
                  {[
                    'Bonus XP for community contributions',
                    'Exclusive community badges',
                    'Early access to new features',
                    'Direct access to the team',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Sparkles className="h-4 w-4 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full bg-gradient-to-r from-primary to-accent">
                  <Link href="/#waitlist">
                    Get Early Access
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Ambassadors */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card className="glass-card relative overflow-hidden border-0 p-8 sm:p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            <div className="relative">
              <Badge className="mb-6 border-primary/30 bg-primary/10 px-4 py-2 text-primary">
                <Star className="mr-2 h-4 w-4" />
                Ambassador Program
              </Badge>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Become an{' '}
                <span className="text-gradient-purple-orange">Ambassador</span>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Help grow the ProofWork community and earn exclusive rewards. Ambassadors get early access, special badges, and direct influence on the platform.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent shadow-lg">
                  <Link href="/#waitlist">
                    Apply Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/ecosystem">Learn More</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <MainFooter />
    </div>
  )
}
