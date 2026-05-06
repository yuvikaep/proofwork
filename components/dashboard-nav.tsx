'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Target, Award, Activity, Trophy, Settings, Shield, Users } from 'lucide-react'

interface DashboardNavProps {
  isAdmin: boolean
}

export function DashboardNav({ isAdmin }: DashboardNavProps) {
  const pathname = usePathname()

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/quests', label: 'Quests', icon: Target },
    { href: '/dashboard/badges', label: 'Badges', icon: Award },
    { href: '/dashboard/activity', label: 'My Activity', icon: Activity },
    { href: '/dashboard/referrals', label: 'Referrals', icon: Users },
    { href: '/dashboard/leaderboard', label: 'Leaderboard', icon: Trophy },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
    ...(isAdmin ? [{ href: '/dashboard/admin', label: 'Admin', icon: Shield }] : []),
  ]

  return (
    <nav className="hidden md:flex items-center gap-1">
      {links.map((link) => {
        const Icon = link.icon
        const isActive = pathname === link.href || 
          (link.href === '/dashboard/quests' && pathname.startsWith('/dashboard/quests/'))
        
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all',
              isActive
                ? 'bg-primary/10 text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            )}
          >
            <Icon className="h-4 w-4" />
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
