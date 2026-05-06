import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Link2,
  Settings,
  Shield
} from 'lucide-react'
import { ProfileForm } from '@/components/settings/profile-form'
import { SocialConnectForm } from '@/components/settings/social-connect-form'
import type { Profile } from '@/lib/types'

export default async function SettingsPage() {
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-gradient-purple-orange">Account Settings</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your profile and connected accounts
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-2">
            <Link2 className="h-4 w-4" />
            Social Connect
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Profile Information
              </CardTitle>
              <CardDescription>
                Update your display name and avatar
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProfileForm profile={profile as Profile} email={user.email || ''} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link2 className="h-5 w-5 text-primary" />
                Social Connections
              </CardTitle>
              <CardDescription>
                Connect your social accounts to build a stronger identity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SocialConnectForm profile={profile as Profile} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
