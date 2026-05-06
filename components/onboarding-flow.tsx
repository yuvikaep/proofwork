'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { completeOnboarding, updateProfile, updateSocialConnections } from '@/app/actions/profile'
import { 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  User, 
  Link2, 
  Rocket,
  Loader2,
  Sparkles
} from 'lucide-react'
import type { Task, UserTask, Profile } from '@/lib/types'
import { cn } from '@/lib/utils'

interface OnboardingFlowProps {
  tasks: Task[]
  userTaskMap: Record<string, UserTask>
  profile: Profile | null
}

export function OnboardingFlow({ tasks, userTaskMap, profile }: OnboardingFlowProps) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [displayName, setDisplayName] = useState(profile?.display_name || '')
  const [twitterHandle, setTwitterHandle] = useState(profile?.twitter_handle || '')
  const [discordHandle, setDiscordHandle] = useState(profile?.discord_handle || '')
  const [telegramHandle, setTelegramHandle] = useState(profile?.telegram_handle || '')

  const steps = [
    { id: 'welcome', title: 'Welcome to ProofWork', icon: Sparkles },
    { id: 'profile', title: 'Set Up Your Profile', icon: User },
    { id: 'social', title: 'Connect Social', icon: Link2 },
    { id: 'complete', title: 'You\'re Ready!', icon: Rocket },
  ]

  const handleNext = async () => {
    setIsLoading(true)
    
    try {
      if (currentStep === 1) {
        // Save profile
        const formData = new FormData()
        formData.set('displayName', displayName)
        await updateProfile(formData)
      } else if (currentStep === 2) {
        // Save social connections
        const formData = new FormData()
        formData.set('twitter_handle', twitterHandle)
        formData.set('discord_handle', discordHandle)
        formData.set('telegram_handle', telegramHandle)
        await updateSocialConnections(formData)
      } else if (currentStep === 3) {
        // Complete onboarding
        await completeOnboarding()
        router.push('/dashboard')
        return
      }
      
      setCurrentStep(prev => prev + 1)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSkip = async () => {
    if (currentStep === 3) {
      setIsLoading(true)
      await completeOnboarding()
      router.push('/dashboard')
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center">
              <div className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full transition-all",
                i < currentStep 
                  ? "bg-gradient-to-br from-primary to-accent" 
                  : i === currentStep 
                    ? "bg-gradient-to-br from-primary to-accent animate-pulse-ring" 
                    : "bg-muted"
              )}>
                {i < currentStep ? (
                  <CheckCircle2 className="h-5 w-5 text-white" />
                ) : (
                  <step.icon className={cn("h-5 w-5", i === currentStep ? "text-white" : "text-muted-foreground")} />
                )}
              </div>
              {i < steps.length - 1 && (
                <div className={cn(
                  "w-12 h-1 mx-2 rounded-full transition-all",
                  i < currentStep ? "bg-gradient-to-r from-primary to-accent" : "bg-muted"
                )} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card className="glass-card border-0 overflow-hidden">
          <CardContent className="p-8">
            {/* Welcome Step */}
            {currentStep === 0 && (
              <div className="text-center space-y-6">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent animate-pulse-ring">
                  <Zap className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">Welcome to ProofWork!</h2>
                  <p className="text-muted-foreground mt-2">
                    Let&apos;s set up your account and get you started on building your proof of work identity.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3 pt-4">
                  {[
                    { title: 'Complete Quests', desc: 'Real tasks, real proof' },
                    { title: 'Earn XP', desc: 'Build your reputation' },
                    { title: 'Level Up', desc: 'Unlock opportunities' },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-lg bg-muted/30 text-center">
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Step */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent mb-4">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold">Set Up Your Profile</h2>
                  <p className="text-muted-foreground mt-1">
                    How should we call you?
                  </p>
                </div>
                <div className="max-w-sm mx-auto space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="displayName">Display Name</Label>
                    <Input
                      id="displayName"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Your display name"
                      className="bg-background/50 border-border/50 text-center text-lg"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Social Step */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent mb-4">
                    <Link2 className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold">Connect Your Socials</h2>
                  <p className="text-muted-foreground mt-1">
                    Optional: Link your accounts for a stronger identity
                  </p>
                </div>
                <div className="max-w-sm mx-auto space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="twitter">Twitter / X</Label>
                    <Input
                      id="twitter"
                      value={twitterHandle}
                      onChange={(e) => setTwitterHandle(e.target.value)}
                      placeholder="@username"
                      className="bg-background/50 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="discord">Discord</Label>
                    <Input
                      id="discord"
                      value={discordHandle}
                      onChange={(e) => setDiscordHandle(e.target.value)}
                      placeholder="username#1234"
                      className="bg-background/50 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telegram">Telegram</Label>
                    <Input
                      id="telegram"
                      value={telegramHandle}
                      onChange={(e) => setTelegramHandle(e.target.value)}
                      placeholder="@username"
                      className="bg-background/50 border-border/50"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Complete Step */}
            {currentStep === 3 && (
              <div className="text-center space-y-6">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500">
                  <Rocket className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">You&apos;re All Set!</h2>
                  <p className="text-muted-foreground mt-2">
                    Welcome to the ProofWork community. Start completing quests to earn XP and build your reputation.
                  </p>
                </div>
                <Badge className="bg-accent/10 text-accent px-4 py-2">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Early Adopter Badge Unlocked!
                </Badge>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/30">
              {currentStep > 0 && currentStep < 3 && (
                <Button 
                  variant="ghost" 
                  onClick={handleSkip}
                  disabled={isLoading}
                >
                  Skip for now
                </Button>
              )}
              {currentStep === 0 && <div />}
              {currentStep === 3 && <div />}
              
              <Button 
                onClick={handleNext}
                disabled={isLoading}
                className="bg-gradient-to-r from-primary to-accent ml-auto"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {currentStep === 3 ? 'Starting...' : 'Saving...'}
                  </>
                ) : (
                  <>
                    {currentStep === 3 ? 'Start Earning' : 'Continue'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
