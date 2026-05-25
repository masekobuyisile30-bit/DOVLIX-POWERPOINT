import { useState, useEffect, useCallback } from 'react'
import { Shield, Clock, Zap, CheckCircle, ArrowRight, Globe, TrendingUp, MessageCircle, Mail, Phone, Sparkles, Pause, Play, ChevronRight } from 'lucide-react'

const TOTAL_SLIDES = 10
const SLIDE_NAMES = ['Title', 'Who We Are', 'The Problem', 'Services', 'Process', 'Results', 'Investment', 'Why Dovlix', 'Let\'s Build', 'Thank You']

export default function DovlixPresentation() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [animationPhase, setAnimationPhase] = useState<'entering' | 'visible'>('entering')
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  const nextSlide = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setAnimationPhase('entering')
      setTimeout(() => {
        setCurrentSlide((p) => p + 1)
        setTimeout(() => setAnimationPhase('visible'), 150)
      }, 400)
    }
  }, [currentSlide])

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setAnimationPhase('entering')
      setTimeout(() => {
        setCurrentSlide((p) => p - 1)
        setTimeout(() => setAnimationPhase('visible'), 150)
      }, 400)
    }
  }, [currentSlide])

  useEffect(() => {
    setAnimationPhase('entering')
    setTimeout(() => setAnimationPhase('visible'), 150)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => setElapsedSeconds((p) => p + 1), 1000)
    return () => clearInterval(timer)
  }, [isPaused])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSlide()
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSlide()
      if (e.key === ' ') { e.preventDefault(); setIsPaused((p) => !p) }
      if (e.key === 'Home') { setCurrentSlide(0); setAnimationPhase('visible') }
      if (e.key === 'End') { setCurrentSlide(TOTAL_SLIDES - 1); setAnimationPhase('visible') }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [nextSlide, prevSlide])

  const minutes = Math.floor(elapsedSeconds / 60)
  const seconds = elapsedSeconds % 60

  const slideClass = `transition-all duration-500 ease-out ${animationPhase === 'entering' ? 'opacity-0 translate-y-6 scale-[0.98]' : 'opacity-100 translate-y-0 scale-100'}`

  return (
    <div className="h-screen w-screen bg-dovix-bg text-dovix-text overflow-hidden font-sans" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* TOP BAR */}
      <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-gradient-to-b from-dovix-bg to-transparent">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold tracking-tight">
            <span className="text-white">DOV</span>
            <span className="text-dovix-cyan" style={{ textShadow: '0 0 12px rgba(0,212,255,0.3)' }}>LIX</span>
          </span>
          <span className="text-[10px] text-dovix-muted tracking-[0.3em] uppercase">Confidential</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-xs text-dovix-muted font-light tabular-nums">{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
          <button onClick={() => setIsPaused(!isPaused)} className="p-2 rounded-lg border border-dovix-border hover:border-dovix-accent/50 text-dovix-muted hover:text-white transition-all">
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <span className="text-xs text-dovix-muted font-light">{currentSlide + 1} / {TOTAL_SLIDES}</span>
        </div>
      </div>

      {/* PROGRESS BAR */}
      <div className="absolute top-0 left-0 right-0 z-50 flex h-0.5">
        {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
          <div key={i} className="flex-1 h-full bg-dovix-border/30">
            <div className={`h-full transition-all duration-700 ${i < currentSlide ? 'w-full bg-dovix-accent/60' : i === currentSlide ? 'bg-dovix-cyan' : 'w-0'}`} style={i === currentSlide ? { width: '100%' } : {}} />
          </div>
        ))}
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-8 left-8 z-50 flex items-center gap-2">
        {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
          <button key={i} onClick={() => { setCurrentSlide(i); setAnimationPhase('visible') }} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentSlide ? 'w-10 bg-dovix-cyan' : 'w-1.5 bg-dovix-border/50 hover:bg-dovix-muted'}`} />
        ))}
      </div>

      {/* NAVIGATION HINT */}
      <div className="absolute bottom-8 right-8 z-50 text-[10px] text-dovix-muted/50 tracking-widest uppercase">
        ← → navigate &nbsp;|&nbsp; Space pause &nbsp;|&nbsp; Home/End jump
      </div>

      {/* SLIDE 1: TITLE */}
      {currentSlide === 0 && (
        <div className={`h-full w-full flex items-center justify-center bg-dovix-bg ${slideClass}`}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-dovix-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-dovix-cyan/5 rounded-full blur-3xl" />
          </div>
          <div className="relative text-center px-6">
            <p className="text-dovix-muted text-xs tracking-[0.4em] uppercase mb-8">Dovlix Solutions</p>
            <h1 className="text-8xl md:text-9xl font-bold tracking-tight mb-6">
              <span className="text-white">DOV</span>
              <span className="text-dovix-cyan" style={{ textShadow: '0 0 40px rgba(0,212,255,0.4), 0 0 80px rgba(0,212,255,0.2)' }}>LIX</span>
            </h1>
            <p className="text-xl md:text-2xl text-white font-light tracking-wide">The Digital Engine Behind Your Business</p>
            <p className="text-dovix-muted text-xs mt-12 tracking-widest uppercase">Confidential · 2026</p>
          </div>
        </div>
      )}

      {/* SLIDE 2: WHO WE ARE */}
      {currentSlide === 1 && (
        <div className={`h-full w-full flex items-center bg-dovix-bg ${slideClass}`}>
          <div className="max-w-7xl mx-auto px-8 w-full grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-dovix-accent text-xs font-medium tracking-[0.3em] uppercase mb-4">Who We Are</p>
              <h2 className="text-4xl md:text-5xl font-light text-white mb-8 leading-tight">Engineered in South Africa,<br />built for growth.</h2>
              <div className="space-y-4 text-dovix-muted font-light leading-relaxed">
                <p>Dovlix is a digital agency that builds websites, automation systems, and AI-powered workflows for businesses ready to grow.</p>
                <p>We take the tech off your plate — so you can focus on what you do best.</p>
                <p>We don't just make things look good. We build systems that save you time, bring in clients, and run without constant attention.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[{ number: '100+', label: 'Projects Delivered' }, { number: '24hrs', label: 'Average Proposal Time' }, { number: '48hrs', label: 'Project Kickoff' }].map((s, i) => (
                <div key={i} className="bg-dovix-surface border border-dovix-border rounded-2xl p-6 flex items-center gap-5">
                  <p className="text-3xl font-light text-dovix-cyan min-w-[90px]">{s.number}</p>
                  <p className="text-dovix-muted text-sm font-light">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SLIDE 3: THE PROBLEM */}
      {currentSlide === 2 && (
        <div className={`h-full w-full flex items-center bg-dovix-bg ${slideClass}`}>
          <div className="max-w-7xl mx-auto px-8 w-full">
            <p className="text-dovix-accent text-xs font-medium tracking-[0.3em] uppercase mb-4">The Problem</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-12">Most South African businesses<br />are invisible online.</h2>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                {['No website or outdated site', 'Invisible on Google', 'Manual admin consuming hours', 'No lead capture after hours', 'Losing 5-20 potential clients monthly'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-dovix-surface border border-dovix-border rounded-xl px-5 py-4">
                    <span className="text-dovix-red/60 text-sm">✕</span>
                    <span className="text-dovix-muted text-sm font-light">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center justify-center text-center bg-dovix-surface border border-dovix-border rounded-2xl p-12">
                <p className="text-8xl font-light text-dovix-cyan mb-4">73%</p>
                <p className="text-dovix-muted text-base font-light">of South African small businesses have no website or an ineffective one</p>
                <p className="text-dovix-muted/40 text-[10px] mt-6">Source: ILO / SME South Africa Report</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE 4: SERVICES */}
      {currentSlide === 3 && (
        <div className={`h-full w-full flex items-center bg-dovix-bg ${slideClass}`}>
          <div className="max-w-7xl mx-auto px-8 w-full">
            <p className="text-dovix-accent text-xs font-medium tracking-[0.3em] uppercase mb-4">Our Services</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-12">What We Build For You</h2>
            <div className="grid grid-cols-3 gap-4 mb-4">
              {[
                { icon: <Globe size={20} />, title: 'Professional Websites', desc: 'High-performance sites built to convert visitors into paying customers.' },
                { icon: <Zap size={20} />, title: 'Business Automation', desc: 'Bookings, follow-ups, invoicing — running while you sleep.' },
                { icon: <MessageCircle size={20} />, title: 'AI Agents & Chatbots', desc: '24/7 lead capture and customer support on WhatsApp and web.' },
              ].map((s, i) => (
                <div key={i} className="bg-dovix-surface border border-dovix-border rounded-2xl p-7">
                  <div className="w-10 h-10 bg-dovix-accent/10 rounded-lg flex items-center justify-center text-dovix-cyan mb-4">{s.icon}</div>
                  <h3 className="text-base font-medium text-white mb-2">{s.title}</h3>
                  <p className="text-dovix-muted text-sm font-light">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
              {[
                { icon: <TrendingUp size={20} />, title: 'SEO & Growth Intelligence', desc: 'Get found on Google by the right people.' },
                { icon: <Sparkles size={20} />, title: 'Marketing Asset Production', desc: 'Branded content that looks world-class.' },
              ].map((s, i) => (
                <div key={i} className="bg-dovix-surface border border-dovix-border rounded-2xl p-7">
                  <div className="w-10 h-10 bg-dovix-accent/10 rounded-lg flex items-center justify-center text-dovix-cyan mb-4">{s.icon}</div>
                  <h3 className="text-base font-medium text-white mb-2">{s.title}</h3>
                  <p className="text-dovix-muted text-sm font-light">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SLIDE 5: PROCESS */}
      {currentSlide === 4 && (
        <div className={`h-full w-full flex items-center bg-dovix-bg ${slideClass}`}>
          <div className="max-w-7xl mx-auto px-8 w-full">
            <p className="text-dovix-accent text-xs font-medium tracking-[0.3em] uppercase mb-4">Our Process</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-16">From first message to live system.</h2>
            <div className="grid grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Discovery', desc: 'Real conversation about your goals. No jargon.' },
                { step: '02', title: 'Roadmap', desc: 'Detailed proposal delivered within 24 hours.' },
                { step: '03', title: 'Development', desc: 'Work begins immediately after 50% deposit.' },
                { step: '04', title: 'Handover', desc: 'We deliver everything and walk you through it.' },
              ].map((s, i) => (
                <div key={i} className="text-center relative">
                  <div className="w-16 h-16 mx-auto bg-dovix-surface border-2 border-dovix-accent/40 rounded-full flex items-center justify-center text-dovix-cyan text-lg font-light mb-5">{s.step}</div>
                  {i < 3 && <div className="absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-dovix-accent/40 to-dovix-cyan/40 hidden md:block" />}
                  <h3 className="text-base font-medium text-white mb-2">{s.title}</h3>
                  <p className="text-dovix-muted text-sm font-light">{s.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-dovix-muted text-sm font-light mt-10">Most projects kick off within 24–48 hours of agreement.</p>
          </div>
        </div>
      )}

      {/* SLIDE 6: RESULTS */}
      {currentSlide === 5 && (
        <div className={`h-full w-full flex items-center bg-dovix-bg ${slideClass}`}>
          <div className="max-w-7xl mx-auto px-8 w-full">
            <p className="text-dovix-accent text-xs font-medium tracking-[0.3em] uppercase mb-4">Results</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-12">The Feeling of Transformation</h2>
            <div className="grid grid-cols-3 gap-6">
              {[
                { quote: 'Dovlix built our booking system. We now get 40+ appointments a month — automatically.', author: 'Dr. Thabo Ndlovu', role: 'Medical Practice Owner, Johannesburg', metric: '40+ bookings/month' },
                { quote: 'We went from invisible to Page 1 on Google in 6 weeks. Our phones have not stopped ringing.', author: 'Sarah Jacobs', role: 'Owner, CleanPro Cape Town', metric: 'Page 1 in 6 weeks' },
                { quote: 'The website Dovlix built makes me look like a full agency. Clients trust me instantly.', author: 'Michael Khumalo', role: 'Real Estate Agent, Pretoria', metric: 'Professional presence' },
              ].map((t, i) => (
                <div key={i} className="bg-dovix-surface border border-dovix-border rounded-2xl p-7 relative">
                  <div className="absolute top-4 right-4 bg-dovix-accent/10 border border-dovix-accent/20 rounded-full px-3 py-1 text-[10px] font-medium text-dovix-cyan">{t.metric}</div>
                  <p className="text-dovix-muted/20 text-5xl leading-none mb-4">"</p>
                  <p className="text-white text-sm font-light italic leading-relaxed mb-6">"{t.quote}"</p>
                  <p className="text-white text-sm font-medium">{t.author}</p>
                  <p className="text-dovix-muted text-xs font-light">{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SLIDE 7: INVESTMENT */}
      {currentSlide === 6 && (
        <div className={`h-full w-full flex items-center bg-dovix-bg ${slideClass}`}>
          <div className="max-w-7xl mx-auto px-8 w-full">
            <p className="text-dovix-accent text-xs font-medium tracking-[0.3em] uppercase mb-4">Investment</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-12">What's This Costing You?</h2>
            <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-dovix-surface border border-dovix-red/10 rounded-2xl p-8">
                <h3 className="text-lg font-medium text-dovix-red/80 mb-6">Without Dovlix</h3>
                <div className="space-y-3 mb-8">
                  {['Invisible on Google', 'Manual admin consuming hours', 'No lead capture after hours', 'Digital presence not reflecting quality', 'Losing potential clients monthly'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-dovix-muted text-sm font-light"><span className="text-dovix-red/50 text-xs">✕</span>{item}</div>
                  ))}
                </div>
                <p className="text-2xl font-light text-dovix-red/60">R0 earned online</p>
              </div>
              <div className="bg-dovix-surface border border-dovix-accent/20 rounded-2xl p-8 relative">
                <div className="absolute top-0 right-0 bg-dovix-accent text-white px-3 py-1 rounded-bl-lg text-[10px] font-medium">RECOMMENDED</div>
                <h3 className="text-lg font-medium text-white mb-6">With Dovlix</h3>
                <div className="space-y-3 mb-8">
                  {['Found on Google by active searchers', 'Automated bookings and invoicing', 'AI lead capture working 24/7', 'Premium digital presence building trust', 'Predictable growing revenue from search'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-dovix-text text-sm font-light"><CheckCircle size={14} className="text-dovix-cyan" />{item}</div>
                  ))}
                </div>
                <p className="text-2xl font-light text-white">From R650<span className="text-dovix-muted text-base">/month</span></p>
                <p className="text-dovix-muted text-sm font-light">Custom builds from R2,200</p>
              </div>
            </div>
            <p className="text-center text-dovix-muted text-sm font-light mt-10">Every business is different. We'll send a tailored proposal within 24 hours.</p>
          </div>
        </div>
      )}

      {/* SLIDE 8: WHY DOVLIX */}
      {currentSlide === 7 && (
        <div className={`h-full w-full flex items-center bg-dovix-bg ${slideClass}`}>
          <div className="max-w-7xl mx-auto px-8 w-full">
            <p className="text-dovix-accent text-xs font-medium tracking-[0.3em] uppercase mb-4">Our Edge</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-16">Why businesses choose Dovlix.</h2>
            <div className="grid grid-cols-3 gap-8">
              {[
                { icon: <Clock size={24} />, title: 'Speed', desc: '24-48 hour project kickoff. Proposals delivered within 24 hours. No waiting weeks to get started.' },
                { icon: <Shield size={24} />, title: 'Quality', desc: 'Custom-coded websites — no cheap templates. Enterprise-grade security on every project.' },
                { icon: <MessageCircle size={24} />, title: 'Support', desc: 'South African team. Same-day WhatsApp support. Real human beings, not bots or overseas call centers.' },
              ].map((item, i) => (
                <div key={i} className="text-center bg-dovix-surface border border-dovix-border rounded-2xl p-8">
                  <div className="w-14 h-14 bg-dovix-accent/10 rounded-full flex items-center justify-center text-dovix-cyan mx-auto mb-5">{item.icon}</div>
                  <h3 className="text-lg font-medium text-white mb-3">{item.title}</h3>
                  <p className="text-dovix-muted text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SLIDE 9: LET'S BUILD */}
      {currentSlide === 8 && (
        <div className={`h-full w-full flex items-center justify-center bg-dovix-surface ${slideClass}`}>
          <div className="text-center px-6 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">Ready to build your digital engine?</h2>
            <p className="text-dovix-muted text-lg font-light mb-10">One conversation. No obligation. Just clarity on what's possible.</p>
            <div className="inline-flex items-center gap-2 bg-dovix-accent hover:bg-dovix-accent/90 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all cursor-pointer shadow-xl shadow-dovix-accent/20">
              Start Your Project <ArrowRight size={20} />
            </div>
            <div className="mt-12 space-y-2 text-dovix-muted text-sm font-light">
              <p className="flex items-center justify-center gap-2"><Mail size={14} /> info@dovlix.com</p>
              <p className="flex items-center justify-center gap-2"><Phone size={14} /> 066 213 5026</p>
              <p className="flex items-center justify-center gap-2"><Globe size={14} /> dovlix.com</p>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE 10: THANK YOU */}
      {currentSlide === 9 && (
        <div className={`h-full w-full flex items-center justify-center bg-dovix-bg ${slideClass}`}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-dovix-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-dovix-cyan/5 rounded-full blur-3xl" />
          </div>
          <div className="relative text-center px-6">
            <h1 className="text-7xl md:text-8xl font-bold tracking-tight mb-6">
              <span className="text-white">DOV</span>
              <span className="text-dovix-cyan" style={{ textShadow: '0 0 40px rgba(0,212,255,0.4)' }}>LIX</span>
            </h1>
            <p className="text-xl text-white font-light mb-8">The Digital Engine Behind Your Business</p>
            <div className="space-y-2 text-dovix-muted text-sm font-light mb-8">
              <p>info@dovlix.com</p>
              <p>066 213 5026</p>
              <p>dovlix.com</p>
            </div>
            <p className="text-white text-lg font-light italic">Let's build something extraordinary.</p>
          </div>
        </div>
      )}
    </div>
  )
}