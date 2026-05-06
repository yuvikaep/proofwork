'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { joinWaitlist } from '@/app/actions/waitlist'
import { CheckCircle2, Loader2, Mail, User, MapPin, MessageCircle } from 'lucide-react'

export function WaitlistForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [position, setPosition] = useState<number | null>(null)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    
    try {
      const result = await joinWaitlist(formData)
      if (result.error) {
        setError(result.error)
      } else {
        setIsSuccess(true)
        setPosition(result.position || null)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <Card className="glass-card border-0 overflow-hidden">
        <CardContent className="p-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent mb-6">
            <CheckCircle2 className="h-10 w-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-2">You&apos;re on the list!</h3>
          {position && (
            <p className="text-4xl font-bold text-gradient-purple-orange mb-4">
              #{position}
            </p>
          )}
          <p className="text-muted-foreground">
            We&apos;ll send you an invite code when it&apos;s your turn.
            Share with friends to move up the list!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-card border-0 overflow-hidden">
      <CardContent className="p-8">
        <form action={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                Name
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="Your name"
                required
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="country" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                Country
              </Label>
              <Input
                id="country"
                name="country"
                placeholder="Your country"
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contact" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-muted-foreground" />
                Telegram / WhatsApp
              </Label>
              <Input
                id="contact"
                name="contact"
                placeholder="@username or phone"
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="referral" className="text-muted-foreground text-sm">
              Referral Code (optional)
            </Label>
            <Input
              id="referral"
              name="referral"
              placeholder="Enter referral code if you have one"
              className="bg-background/50 border-border/50 focus:border-primary"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}

          <Button 
            type="submit" 
            size="lg"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-primary via-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg shadow-primary/25"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Joining...
              </>
            ) : (
              'Join Waitlist'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
