import Link from 'next/link'
import { 
  Zap, 
  Twitter, 
  Send, 
  MessageCircle,
  FileText,
  Layers,
  Users,
  Globe,
  Mail,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const footerLinks = {
  product: [
    { href: '/', label: 'Home' },
    { href: '/ecosystem', label: 'Ecosystem' },
    { href: '/whitepaper', label: 'Whitepaper' },
    { href: '/#waitlist', label: 'Join Waitlist' },
  ],
  community: [
    { href: '/community', label: 'Community Hub' },
    { href: '/community/discord', label: 'Discord' },
    { href: '/community/twitter', label: 'Twitter' },
    { href: '/community/telegram', label: 'Telegram' },
  ],
  resources: [
    { href: '/whitepaper', label: 'Documentation' },
    { href: '/ecosystem', label: 'How It Works' },
    { href: '/#features', label: 'Features' },
    { href: '/#faq', label: 'FAQ' },
  ],
}

const socialLinks = [
  { href: 'https://twitter.com/proofwork', icon: Twitter, label: 'Twitter' },
  { href: 'https://discord.gg/proofwork', icon: MessageCircle, label: 'Discord' },
  { href: 'https://t.me/proofwork', icon: Send, label: 'Telegram' },
]

export function MainFooter() {
  return (
    <footer className="border-t border-border/30 bg-background/50 backdrop-blur-sm">
      {/* Main Footer */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gradient-purple-orange">ProofWork</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Build your proof of work identity. Complete real tasks, earn rewards, and showcase verified proof of what you can do.
            </p>
            <p className="text-2xl font-bold text-gradient-purple-orange mb-6">
              Earn. Prove. Grow.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              Community
            </h3>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Stay Updated</p>
                <p className="text-sm text-muted-foreground">Get the latest news and updates</p>
              </div>
            </div>
            <Button asChild className="bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/25">
              <Link href="/#waitlist">
                Join Waitlist
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>2024 ProofWork. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span>Global</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
