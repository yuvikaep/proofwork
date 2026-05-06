'use client'

import { useEffect, useState } from 'react'

interface Star {
  id: number
  size: number
  left: number
  top: number
  duration: number
  delay: number
  opacity: number
}

interface Particle {
  id: number
  size: number
  left: number
  top: number
  duration: number
  delay: number
  color: 'purple' | 'orange'
}

export function AnimatedBackground() {
  const [stars, setStars] = useState<Star[]>([])
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Generate stars
    const generatedStars: Star[] = []
    for (let i = 0; i < 100; i++) {
      generatedStars.push({
        id: i,
        size: 1 + Math.random() * 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 2 + Math.random() * 4,
        delay: Math.random() * 5,
        opacity: 0.2 + Math.random() * 0.8,
      })
    }
    setStars(generatedStars)

    // Generate particles
    const generatedParticles: Particle[] = []
    for (let i = 0; i < 40; i++) {
      generatedParticles.push({
        id: i,
        size: 2 + Math.random() * 4,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 10 + Math.random() * 15,
        delay: Math.random() * 10,
        color: i < 25 ? 'purple' : 'orange',
      })
    }
    setParticles(generatedParticles)
    
    setMounted(true)
  }, [])

  return (
    <>
      {/* Fixed background container */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        {/* Pure Black Base */}
        <div className="absolute inset-0 bg-black" />

        {/* Gradient Mesh Background */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 70% 10%, rgba(147, 51, 234, 0.2) 0%, transparent 50%),
              radial-gradient(ellipse 70% 50% at 20% 80%, rgba(249, 115, 22, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse 60% 60% at 80% 70%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)
            `,
          }}
        />

        {/* Animated Aurora Waves */}
        <div 
          className="absolute inset-0 opacity-60"
          style={{
            background: `
              radial-gradient(ellipse 100% 50% at 50% 0%, rgba(147, 51, 234, 0.25) 0%, transparent 60%)
            `,
            animation: 'glow-pulse 8s ease-in-out infinite',
          }}
        />

        {/* Grid Pattern - More Visible */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(147, 51, 234, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(147, 51, 234, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Large Gradient Orbs */}
        <div 
          className="absolute rounded-full"
          style={{
            width: '800px',
            height: '800px',
            left: '-300px',
            top: '-100px',
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.35) 0%, rgba(147, 51, 234, 0.1) 40%, transparent 70%)',
            filter: 'blur(60px)',
            animation: 'glow-pulse 6s ease-in-out infinite',
          }}
        />
        <div 
          className="absolute rounded-full"
          style={{
            width: '700px',
            height: '700px',
            right: '-200px',
            top: '30%',
            background: 'radial-gradient(circle, rgba(249, 115, 22, 0.3) 0%, rgba(249, 115, 22, 0.1) 40%, transparent 70%)',
            filter: 'blur(50px)',
            animation: 'glow-pulse 8s ease-in-out infinite',
            animationDelay: '2s',
          }}
        />
        <div 
          className="absolute rounded-full"
          style={{
            width: '600px',
            height: '600px',
            left: '20%',
            bottom: '-150px',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.25) 0%, rgba(168, 85, 247, 0.1) 40%, transparent 70%)',
            filter: 'blur(50px)',
            animation: 'glow-pulse 7s ease-in-out infinite',
            animationDelay: '4s',
          }}
        />
        <div 
          className="absolute rounded-full"
          style={{
            width: '500px',
            height: '500px',
            right: '25%',
            top: '60%',
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 60%)',
            filter: 'blur(40px)',
            animation: 'glow-pulse 9s ease-in-out infinite',
            animationDelay: '3s',
          }}
        />

        {/* Stars - Only render when mounted to avoid hydration mismatch */}
        {mounted && stars.map((star) => (
          <div
            key={`star-${star.id}`}
            className="absolute rounded-full bg-white"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${star.left}%`,
              top: `${star.top}%`,
              opacity: star.opacity,
              animation: `twinkle ${star.duration}s ease-in-out infinite`,
              animationDelay: `${star.delay}s`,
              boxShadow: '0 0 3px rgba(255, 255, 255, 0.5)',
            }}
          />
        ))}

        {/* Floating Particles */}
        {mounted && particles.map((particle) => (
          <div
            key={`particle-${particle.id}`}
            className="absolute rounded-full"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              background: particle.color === 'purple' 
                ? 'rgba(147, 51, 234, 0.7)' 
                : 'rgba(249, 115, 22, 0.6)',
              boxShadow: particle.color === 'purple'
                ? '0 0 15px rgba(147, 51, 234, 0.5)'
                : '0 0 12px rgba(249, 115, 22, 0.4)',
              animation: `particle-float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}

        {/* Floating Geometric Shapes */}
        <div
          className="absolute rounded-full border-2 border-purple-500/30"
          style={{
            width: '180px',
            height: '180px',
            left: '8%',
            top: '15%',
            animation: 'float 10s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full border border-orange-500/20"
          style={{
            width: '120px',
            height: '120px',
            right: '12%',
            top: '55%',
            animation: 'float 12s ease-in-out infinite',
            animationDelay: '3s',
          }}
        />
        <div
          className="absolute rounded-full border border-purple-400/15"
          style={{
            width: '90px',
            height: '90px',
            left: '30%',
            bottom: '20%',
            animation: 'float 8s ease-in-out infinite',
            animationDelay: '5s',
          }}
        />
        
        {/* Floating Squares */}
        <div
          className="absolute border border-purple-500/20"
          style={{
            width: '60px',
            height: '60px',
            right: '20%',
            top: '30%',
            transform: 'rotate(45deg)',
            animation: 'float-slow 15s ease-in-out infinite',
          }}
        />
        <div
          className="absolute border border-orange-500/15"
          style={{
            width: '40px',
            height: '40px',
            left: '15%',
            top: '65%',
            transform: 'rotate(12deg)',
            animation: 'float-slow 18s ease-in-out infinite',
            animationDelay: '4s',
          }}
        />

        {/* Glowing Vertical Lines */}
        <div
          className="absolute w-px"
          style={{
            height: '250px',
            left: '25%',
            top: '10%',
            background: 'linear-gradient(to bottom, transparent, rgba(147, 51, 234, 0.4), transparent)',
            animation: 'line-glow 5s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-px"
          style={{
            height: '180px',
            right: '30%',
            top: '40%',
            background: 'linear-gradient(to bottom, transparent, rgba(249, 115, 22, 0.3), transparent)',
            animation: 'line-glow 6s ease-in-out infinite',
            animationDelay: '2s',
          }}
        />
        
        {/* Glowing Horizontal Lines */}
        <div
          className="absolute h-px"
          style={{
            width: '350px',
            left: '5%',
            top: '75%',
            background: 'linear-gradient(to right, transparent, rgba(147, 51, 234, 0.25), transparent)',
            animation: 'line-glow 7s ease-in-out infinite',
            animationDelay: '1s',
          }}
        />

        {/* Scan Line Effect */}
        <div
          className="absolute left-0 right-0"
          style={{
            height: '200px',
            background: 'linear-gradient(to bottom, transparent, rgba(147, 51, 234, 0.04), rgba(147, 51, 234, 0.06), rgba(147, 51, 234, 0.04), transparent)',
            animation: 'scan 12s linear infinite',
          }}
        />

        {/* Corner Accents */}
        <div
          className="absolute"
          style={{
            width: '400px',
            height: '400px',
            top: 0,
            right: 0,
            background: 'radial-gradient(circle at 100% 0%, rgba(147, 51, 234, 0.15) 0%, transparent 50%)',
          }}
        />
        <div
          className="absolute"
          style={{
            width: '400px',
            height: '400px',
            bottom: 0,
            left: 0,
            background: 'radial-gradient(circle at 0% 100%, rgba(249, 115, 22, 0.12) 0%, transparent 50%)',
          }}
        />

        {/* Vignette Effect */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%)',
          }}
        />

        {/* Noise Texture */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
    </>
  )
}
