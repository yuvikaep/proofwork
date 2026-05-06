import { redirect } from 'next/navigation'

// Sign up is now invite-only, redirect to waitlist
export default function SignUpPage() {
  redirect('/#waitlist')
}
