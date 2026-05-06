import Link from 'next/link'
import { MainNavbar } from '@/components/main-navbar'
import { MainFooter } from '@/components/main-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  MessageCircle,
  Users,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Hash,
  Volume2,
  Shield,
  Zap,
  Trophy,
  HelpCircle,
  Megaphone,
  Code,
} from 'lucide-react'

export const metadata = {
  title: 'Discord Community - ProofWork',
  description: 'Join the ProofWork Discord server for real-time discussions, support, and community events.',
}

const channels = [
  { name: 'general', desc: 'General discussions and introductions', icon: Hash },
  { name: 'announcements', desc: 'Official updates and news', icon: Megaphone },
  { name: 'support', desc: 'Get help from the community and team', icon: HelpCircle },
  { name: 'showcase', desc: 'Share your completed quests and achievements', icon: Trophy },
  { name: 'builders', desc: 'Discuss building and development', icon: Code },
  { name: 'voice-chat', desc: 'Live voice discussions and AMAs', icon: Volume2 },
]

const serverStats = [
  { label: 'Members', value: '5,000+' },
  { label: 'Online Now', value: '500+' },
  { label: 'Channels', value: '20+' },
  { label: 'Daily Messages', value: '1,000+' },
]

export default function DiscordPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-[#5865F2]/20 animate-glow-pulse" />
        <div className="absolute -right-40 top-1/2 h-[700px] w-[700px] rounded-full bg-primary/15 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <MainNavbar />

      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#5865F2] to-[#7289DA] shadow-2xl shadow-[#5865F2]/30">
              <MessageCircle className="h-12 w-12 text-white" />
            </div>
            <Badge className="mb-6 border-[#5865F2]/30 bg-[#5865F2]/10 px-4 py-2 text-[#5865F2]">
              <MessageCircle className="mr-2 h-4 w-4" />
              Discord Server
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-foreground">Join Our</span>{' '}
              <span className="text-[#5865F2]">Discord</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              The heart of our community. Connect, chat, and grow with fellow builders.
            </p>
            
            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {serverStats.map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-muted/30">
                  <p className="text-2xl font-bold text-[#5865F2]">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button size="lg" asChild className="bg-gradient-to-r from-[#5865F2] to-[#7289DA] shadow-lg shadow-[#5865F2]/30 hover:shadow-[#5865F2]/50">
                <a href="https://discord.gg/proofwork" target="_blank" rel="noopener noreferrer">
                  Join Discord Server
                  <ExternalLink className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Explore Our <span className="text-[#5865F2]">Channels</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Organized spaces for every type of discussion
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((channel, i) => (
              <Card key={i} className="glass-card border-0 p-6 transition-all hover:scale-[1.02] hover:border-[#5865F2]/50">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5865F2]/20">
                    <channel.icon className="h-6 w-6 text-[#5865F2]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">#{channel.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{channel.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Why Join Our <span className="text-[#5865F2]">Discord?</span>
              </h2>
              <div className="mt-8 space-y-4">
                {[
                  { icon: Users, title: 'Active Community', desc: 'Connect with thousands of like-minded builders' },
                  { icon: Zap, title: 'Real-time Support', desc: 'Get help from the team and community instantly' },
                  { icon: Sparkles, title: 'Exclusive Content', desc: 'Access Discord-only announcements and alpha' },
                  { icon: Shield, title: 'Verified Roles', desc: 'Earn special roles based on your achievements' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/30">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#5865F2]/20">
                      <item.icon className="h-6 w-6 text-[#5865F2]" />
                    </div>
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="glass-card border-0 p-8 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#5865F2] to-[#7289DA] shadow-xl mb-6">
                <MessageCircle className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Ready to Join?</h3>
              <p className="text-muted-foreground mb-6">
                Click below to join our Discord server and become part of the ProofWork community.
              </p>
              <Button asChild className="w-full bg-gradient-to-r from-[#5865F2] to-[#7289DA]">
                <a href="https://discord.gg/proofwork" target="_blank" rel="noopener noreferrer">
                  Join Now
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <MainFooter />
    </div>
  )
}
