'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { updateSocialConnections } from '@/app/actions/profile'
import { Loader2, CheckCircle2, Twitter, Linkedin, Github, Wallet, MessageCircle } from 'lucide-react'
import type { Profile } from '@/lib/types'

interface SocialConnectFormProps {
  profile: Profile
}

const socialPlatforms = [
  { 
    id: 'twitter', 
    name: 'Twitter / X', 
    icon: Twitter, 
    field: 'twitter_handle',
    placeholder: '@username',
    gradient: 'from-blue-400 to-blue-500'
  },
  { 
    id: 'linkedin', 
    name: 'LinkedIn', 
    icon: Linkedin, 
    field: 'linkedin_url',
    placeholder: 'linkedin.com/in/username',
    gradient: 'from-blue-600 to-blue-700'
  },
  { 
    id: 'github', 
    name: 'GitHub', 
    icon: Github, 
    field: 'github_handle',
    placeholder: '@username',
    gradient: 'from-gray-700 to-gray-800'
  },
  { 
    id: 'discord', 
    name: 'Discord', 
    icon: MessageCircle, 
    field: 'discord_handle',
    placeholder: 'username#1234',
    gradient: 'from-indigo-500 to-indigo-600'
  },
  { 
    id: 'telegram', 
    name: 'Telegram', 
    icon: MessageCircle, 
    field: 'telegram_handle',
    placeholder: '@username',
    gradient: 'from-sky-400 to-sky-500'
  },
  { 
    id: 'wallet', 
    name: 'Wallet Address', 
    icon: Wallet, 
    field: 'wallet_address',
    placeholder: '0x...',
    gradient: 'from-primary to-accent'
  },
]

export function SocialConnectForm({ profile }: SocialConnectFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const getFieldValue = (field: string) => {
    switch (field) {
      case 'twitter_handle': return profile?.twitter_handle || ''
      case 'linkedin_url': return profile?.linkedin_url || ''
      case 'github_handle': return profile?.github_handle || ''
      case 'discord_handle': return profile?.discord_handle || ''
      case 'telegram_handle': return profile?.telegram_handle || ''
      case 'wallet_address': return profile?.wallet_address || ''
      default: return ''
    }
  }

  const connectedCount = socialPlatforms.filter(p => getFieldValue(p.field)).length

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setMessage(null)

    try {
      const result = await updateSocialConnections(formData)
      if (result.error) {
        setMessage({ type: 'error', text: result.error })
      } else {
        setMessage({ type: 'success', text: 'Social connections updated!' })
      }
    } catch {
      setMessage({ type: 'error', text: 'Something went wrong' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <Card className="border-0 bg-muted/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Connection Status</p>
              <p className="text-sm text-muted-foreground">
                {connectedCount} of {socialPlatforms.length} accounts connected
              </p>
            </div>
            <Badge 
              variant="secondary" 
              className={connectedCount === socialPlatforms.length ? 'bg-green-500/10 text-green-500' : 'bg-primary/10 text-primary'}
            >
              {connectedCount === socialPlatforms.length ? 'All Connected!' : `${connectedCount} Connected`}
            </Badge>
          </div>
          <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-accent transition-all"
              style={{ width: `${(connectedCount / socialPlatforms.length) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <form action={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {socialPlatforms.map((platform) => {
            const Icon = platform.icon
            const value = getFieldValue(platform.field)
            const isConnected = !!value

            return (
              <div key={platform.id} className="space-y-2">
                <Label htmlFor={platform.id} className="flex items-center gap-2">
                  <div className={`flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br ${platform.gradient}`}>
                    <Icon className="h-3 w-3 text-white" />
                  </div>
                  {platform.name}
                  {isConnected && (
                    <CheckCircle2 className="h-4 w-4 text-green-500 ml-auto" />
                  )}
                </Label>
                <Input
                  id={platform.id}
                  name={platform.field}
                  defaultValue={value}
                  placeholder={platform.placeholder}
                  className="bg-background/50 border-border/50"
                />
              </div>
            )
          })}
        </div>

        {message && (
          <p className={`text-sm ${message.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
            {message.text}
          </p>
        )}

        <Button 
          type="submit" 
          disabled={isLoading}
          className="bg-gradient-to-r from-primary to-accent"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Connections'
          )}
        </Button>
      </form>

      <p className="text-xs text-muted-foreground">
        Connecting your social accounts helps build a stronger proof of work identity and unlocks the Social Butterfly badge.
      </p>
    </div>
  )
}
