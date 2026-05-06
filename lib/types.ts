export type TaskCategory = 'onboarding' | 'social' | 'skill' | 'job' | 'web3'
export type TaskDifficulty = 'easy' | 'medium' | 'hard'
export type ProofType = 'text' | 'image' | 'link' | 'file'
export type TaskStatus = 'in_progress' | 'submitted' | 'approved' | 'rejected'
export type WaitlistStatus = 'pending' | 'approved' | 'rejected'
export type BadgeCategory = 'achievement' | 'level' | 'special' | 'streak'

export interface Profile {
  id: string
  display_name: string | null
  avatar_url: string | null
  total_xp: number
  level: number
  is_admin: boolean
  onboarding_completed: boolean
  twitter_handle: string | null
  linkedin_url: string | null
  github_handle: string | null
  discord_handle: string | null
  telegram_handle: string | null
  wallet_address: string | null
  current_streak: number
  longest_streak: number
  last_checkin_date: string | null
  referral_code: string | null
  referred_by: string | null
  total_referrals: number
  created_at: string
  updated_at: string
}

export interface DailyCheckin {
  id: string
  user_id: string
  checkin_date: string
  xp_earned: number
  streak_day: number
  created_at: string
}

export type ReferralStatus = 'pending' | 'signed_up' | 'completed' | 'expired'

export interface Referral {
  id: string
  referrer_id: string
  referred_id: string | null
  referred_email: string | null
  referral_code: string
  status: ReferralStatus
  xp_earned: number
  created_at: string
  completed_at: string | null
  referred?: Profile
}

export interface Task {
  id: string
  title: string
  description: string | null
  category: TaskCategory
  difficulty: TaskDifficulty
  xp_reward: number
  proof_type: ProofType
  instructions: string | null
  is_repeatable: boolean
  cooldown_hours: number
  is_active: boolean
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface UserTask {
  id: string
  user_id: string
  task_id: string
  status: TaskStatus
  proof_data: string | null
  proof_url: string | null
  reviewer_id: string | null
  rejection_reason: string | null
  xp_earned: number
  started_at: string
  submitted_at: string | null
  reviewed_at: string | null
  created_at: string
  task?: Task
  reviewer?: Profile
}

export interface XPTransaction {
  id: string
  user_id: string
  source_type: 'task' | 'referral' | 'bonus' | 'streak'
  source_id: string | null
  amount: number
  transaction_type: 'credit' | 'debit'
  description: string | null
  created_at: string
}

export interface Waitlist {
  id: string
  name: string
  email: string
  country: string | null
  contact_method: string | null
  referral_code: string | null
  status: WaitlistStatus
  invite_code: string | null
  position: number | null
  created_at: string
  approved_at: string | null
}

export interface Badge {
  id: string
  name: string
  description: string | null
  icon: string
  category: BadgeCategory
  requirement_type: 'xp' | 'tasks_completed' | 'level' | 'streak' | 'special'
  requirement_value: number
  is_active: boolean
  created_at: string
}

export interface UserBadge {
  id: string
  user_id: string
  badge_id: string
  earned_at: string
  badge?: Badge
}

export const CATEGORY_CONFIG: Record<TaskCategory, { label: string; color: string; icon: string }> = {
  onboarding: { label: 'Onboarding', color: 'bg-primary/10 text-primary', icon: 'Rocket' },
  social: { label: 'Social', color: 'bg-pink-500/10 text-pink-400', icon: 'Users' },
  skill: { label: 'Skill', color: 'bg-amber-500/10 text-amber-400', icon: 'GraduationCap' },
  job: { label: 'Job', color: 'bg-emerald-500/10 text-emerald-400', icon: 'Briefcase' },
  web3: { label: 'Web3', color: 'bg-accent/10 text-accent', icon: 'Wallet' },
}

export const DIFFICULTY_CONFIG: Record<TaskDifficulty, { label: string; color: string; xpMultiplier: number }> = {
  easy: { label: 'Easy', color: 'bg-green-500/10 text-green-400', xpMultiplier: 1 },
  medium: { label: 'Medium', color: 'bg-yellow-500/10 text-yellow-400', xpMultiplier: 1.5 },
  hard: { label: 'Hard', color: 'bg-red-500/10 text-red-400', xpMultiplier: 2 },
}

export const STATUS_CONFIG: Record<TaskStatus, { label: string; color: string }> = {
  in_progress: { label: 'In Progress', color: 'bg-blue-500/10 text-blue-400' },
  submitted: { label: 'Submitted', color: 'bg-yellow-500/10 text-yellow-400' },
  approved: { label: 'Approved', color: 'bg-green-500/10 text-green-400' },
  rejected: { label: 'Rejected', color: 'bg-red-500/10 text-red-400' },
}
