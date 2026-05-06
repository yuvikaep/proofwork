import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { DashboardNav } from '@/components/dashboard-nav'
import { UserNav } from '@/components/user-nav'
import type { Profile } from '@/lib/types'
import Link from 'next/link'
import { Zap } from 'lucide-react'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Check if user needs to complete onboarding
  if (profile && !profile.onboarding_completed) {
    // Allow access to onboarding page
    // The actual redirect to onboarding is handled in individual pages
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Animated Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/10 animate-glow-pulse" />
        <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-accent/10 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-border/30 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-gradient-purple-orange">ProofWork</span>
            </Link>
            <DashboardNav isAdmin={profile?.is_admin || false} />
          </div>
          <UserNav profile={profile as Profile} email={user.email || ''} />
        </div>
      </header>
      <main className="container py-6">{children}</main>
    </div>
  )
}
