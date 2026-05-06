import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ReferralSystem } from '@/components/referral-system'

export default async function ReferralsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) {
    redirect('/auth/login')
  }

  // Redirect to onboarding if not completed
  if (!profile.onboarding_completed) {
    redirect('/dashboard/onboarding')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          <span className="text-gradient-purple-orange">Referrals</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Invite friends and earn rewards together
        </p>
      </div>

      <ReferralSystem 
        userId={user.id}
        referralCode={profile.referral_code || ''}
        totalReferrals={profile.total_referrals || 0}
      />
    </div>
  )
}
