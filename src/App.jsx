import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ChefHat, Flame, Star, Zap, Waves, Droplets, Sparkles, Coffee,
  ArrowUpRight, ArrowRight, Phone, Mail, MapPin,
  Upload, CheckCircle2, Menu, X, ShieldCheck, Award, Clock,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Data
---------------------------------------------------------------- */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Visit Us', href: '#contact' },
]

const SERVICES = [
  { icon: ChefHat, title: 'Tonkotsu Ramen', text: 'Our signature bowl — rich pork-and-chicken broth slow-simmered for hours, served over tender kakuni chashu and a soft-boiled egg.' },
  { icon: Flame, title: 'Habanero Tonkotsu', text: 'The standout spicy bowl: habanero heat perfectly balanced with our deep, creamy tonkotsu base. A fan favorite for a reason.' },
  { icon: Star, title: 'Takoyaki', text: 'Golden crisp octopus balls topped with dancing bonito flakes and seaweed — our most-loved appetizer, every single time.' },
  { icon: Zap, title: 'Chicken Karaage', text: 'Crunchy, juicy Japanese fried chicken. The Black Pepper and spicy variations are Yelp favorites worth ordering twice.' },
  { icon: Waves, title: 'Eel Bowl (Unagi Don)', text: 'Broiled eel over seasoned rice with sweet unagi sauce and house-pickled vegetables — a repeat-order classic our regulars swear by.' },
  { icon: Droplets, title: 'Tsukemen', text: 'Thick noodles served separately for dipping in concentrated shoyu-pork broth. A creative standout for serious noodle lovers.' },
  { icon: Sparkles, title: 'Kaki Fry', text: 'Crispy breaded oysters fried light — praised for that perfect crunch without any heaviness. Order a second plate.' },
  { icon: Coffee, title: 'Matcha Drinks', text: 'House-made matcha lattes and our signature Matcha Avalanche, brewed from authentic Japanese matcha powder.' },
]

const PILLARS = [
  {
    n: '01', title: 'Years of Craft',
    end: 4, suffix: '+', label: 'years serving San Jose',
    desc: "Chef-owner Shogo Hara opened Ramen Champ in 2021 after years perfecting his craft at South Bay ramen shops. Every bowl reflects that dedication.",
  },
  {
    n: '02', title: 'Community Love',
    end: 579, suffix: '+', label: 'Yelp reviews',
    desc: "Repeatedly ranked in Yelp's Top 10 Best Ramen in San Jose. Reviewers return weekly — many describe us as their favorite neighborhood secret.",
  },
  {
    n: '03', title: 'Menu Depth',
    end: 8, suffix: '+', label: 'signature dishes',
    desc: "From Jiro-style ramen and tsukemen to takoyaki, karaage, unagi don, and house matcha — a full Japanese kitchen in one place.",
  },
]

const STEPS = [
  {
    num: '01', title: 'Walk In', tagline: 'Find a seat, feel at home.',
    text: "Our cozy South San Jose restaurant is family-friendly and open daily for lunch and dinner. High chairs, a welcoming team, and no reservation needed — just show up.",
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    alt: 'Warm restaurant interior',
    meta: 'Step 1 / Welcome',
  },
  {
    num: '02', title: 'Choose Your Bowl', tagline: 'Every bowl built for you.',
    text: "From our signature tonkotsu to the fiery habanero variation and the creative tsukemen, our team guides newcomers and greets regulars by name.",
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    alt: 'Steaming ramen bowl close-up',
    meta: 'Step 2 / Order',
  },
  {
    num: '03', title: 'Savor the Craft', tagline: 'Years in every spoonful.',
    text: "Chef-owner Shogo Hara slow-simmers every broth for hours. The Bay Area's only authentic Jiro-style ramen specialist — as recognized by KQED — right here in your neighborhood.",
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80',
    alt: 'Ramen being crafted in the kitchen',
    meta: 'Step 3 / Savor',
  },
]

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ end, suffix = '', duration = 2000 }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const startTs = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - startTs) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setValue(Math.round(end * eased))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])

  return <span ref={ref} className="tabular-nums">{value}{suffix}</span>
}

/* ----------------------------------------------------------------
   Feature Card 1 — Ramen Shuffler
---------------------------------------------------------------- */
function RamenShuffler() {
  const items = [
    { tag: 'Signature', label: 'Tonkotsu — rich pork & chicken broth', detail: 'Fan Fave' },
    { tag: 'Spicy', label: 'Habanero Tonkotsu — heat meets depth', detail: 'Bold' },
    { tag: "Chef's", label: 'Tsukemen — dipping ramen, thick noodles', detail: 'Creative' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack(prev => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-44 w-full">
      {stack.map((item, i) => (
        <div
          key={item.tag}
          style={{
            transform: `translate(${i * 14}px, ${i * 14}px) scale(${1 - i * 0.05})`,
            zIndex: stack.length - i,
            opacity: 1 - i * 0.25,
            transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.6s ease',
          }}
          className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-1 rounded-full">
              {item.tag}
            </span>
            <span className="font-mono text-xs text-muted">{item.detail}</span>
          </div>
          <div className="mt-4 font-display text-lg font-semibold text-ink leading-tight">
            {item.label}
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            {Array.from({ length: 24 }).map((_, idx) => (
              <span key={idx} className="h-1 w-1 rounded-full"
                style={{ background: idx < 24 - i * 6 ? '#C0392B' : '#E0E0E0' }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 2 — Broth Drops (signature animation, food/ramen)
---------------------------------------------------------------- */
function BrothDrops() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(8)

  const statuses = [
    { text: 'Broth simmering · rich & deep', label: 'Simmering', tone: 'primary' },
    { text: 'Noodles going in · almost ready', label: 'In Progress', tone: 'accent' },
    { text: 'Bowl ready · toppings on', label: 'Ready', tone: 'primary' },
    { text: 'Served hot · enjoy every drop', label: 'Served', tone: 'emerald' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx(idx => {
        const next = (idx + 1) % statuses.length
        if (next === 0) setCount(c => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const drops = [
    { left: '15%', delay: '0.0s', dur: '2.6s', size: 14 },
    { left: '26%', delay: '1.3s', dur: '3.0s', size: 11 },
    { left: '38%', delay: '0.6s', dur: '2.8s', size: 16 },
    { left: '50%', delay: '1.8s', dur: '2.4s', size: 12 },
    { left: '63%', delay: '0.9s', dur: '3.1s', size: 15 },
    { left: '75%', delay: '2.0s', dur: '2.7s', size: 11 },
    { left: '86%', delay: '0.4s', dur: '2.9s', size: 14 },
  ]

  const ripples = [
    { left: '22%', delay: '0.2s' },
    { left: '48%', delay: '1.0s' },
    { left: '76%', delay: '1.8s' },
  ]

  const status = statuses[statusIdx]
  const toneText = status.tone === 'emerald' ? 'text-emerald-600' : status.tone === 'accent' ? 'text-accent-dark' : 'text-primary-dark'
  const toneDot = status.tone === 'emerald' ? 'bg-emerald-500' : status.tone === 'accent' ? 'bg-accent' : 'bg-primary'

  return (
    <div className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/15"
      style={{ background: 'linear-gradient(180deg, #FFF6E8 0%, #F9EDD0 70%, #F0D4A0 100%)' }}>
      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-white/60 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-white/50 blur-xl" />

      {/* Header */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <ChefHat className="h-3.5 w-3.5 text-primary-dark" strokeWidth={2.2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-dark">Kitchen Status</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-ink tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">served</span>
        </div>
      </div>

      {/* Ladle / bowl source bar */}
      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="8" width="400" height="6" rx="3" fill="#C0392B" fillOpacity="0.2" />
        <rect x="0" y="9" width="400" height="1.5" fill="#922B21" fillOpacity="0.35" />
        <rect x="0" y="6" width="6" height="10" rx="1.5" fill="#922B21" fillOpacity="0.45" />
        <rect x="394" y="6" width="6" height="10" rx="1.5" fill="#922B21" fillOpacity="0.45" />
        {[60, 152, 248, 340].map(x => (
          <g key={x}>
            <circle cx={x} cy="6" r="4" fill="#C0392B" fillOpacity="0.4" />
            <circle cx={x} cy="6" r="2" fill="#922B21" fillOpacity="0.5" />
          </g>
        ))}
      </svg>

      {/* Broth drop field */}
      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {drops.map((d, i) => (
          <svg key={i} className="absolute top-0"
            style={{
              left: d.left,
              width: `${d.size}px`,
              height: `${Math.round(d.size * 1.5)}px`,
              animation: `rain-fall ${d.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${d.delay} infinite`,
              filter: 'drop-shadow(0 1px 2px rgba(192,57,43,0.3))',
              transform: 'translateX(-50%)',
            }}
            viewBox="0 0 24 36">
            <defs>
              <linearGradient id={`drop-r-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F5C28A" />
                <stop offset="50%" stopColor="#E67E22" />
                <stop offset="100%" stopColor="#C0392B" />
              </linearGradient>
            </defs>
            <path d="M12 2 C 9 9, 4 17, 4 24 a 8 8 0 0 0 16 0 C 20 17, 15 9, 12 2 Z" fill={`url(#drop-r-${i})`} />
            <ellipse cx="9" cy="22" rx="2" ry="3.5" fill="white" fillOpacity="0.45" />
          </svg>
        ))}
      </div>

      {/* Broth surface */}
      <svg className="absolute bottom-9 left-3 right-3 h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
        <path d="M 0,6 Q 12.5,2 25,6 T 50,6 T 75,6 T 100,6 T 125,6 T 150,6 T 175,6 T 200,6"
          fill="none" stroke="#C0392B" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M 0,8 Q 12.5,5 25,8 T 50,8 T 75,8 T 100,8 T 125,8 T 150,8 T 175,8 T 200,8"
          fill="none" stroke="#E67E22" strokeOpacity="0.25" strokeWidth="0.8" />
      </svg>

      {/* Ripples */}
      <div className="absolute bottom-[34px] left-3 right-3 h-2">
        {ripples.map((r, i) => (
          <span key={i} className="absolute top-0 -translate-x-1/2 rounded-full border border-primary-dark/40"
            style={{ left: r.left, width: '4px', height: '4px', animation: `rain-ripple 2.4s ease-out ${r.delay} infinite` }} />
        ))}
      </div>

      {/* Status */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'accent' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`}
            style={{ animation: 'rain-fadein 0.35s ease-out' }}>
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>
          {status.label}
        </span>
      </div>

      <style>{`
        @keyframes rain-fall {
          0%   { transform: translate(-50%, -10px); opacity: 0; }
          12%  { opacity: 1; }
          82%  { opacity: 1; }
          100% { transform: translate(-50%, 95px); opacity: 0; }
        }
        @keyframes rain-ripple {
          0%   { transform: translateX(-50%) scale(0.4); opacity: 0.9; }
          80%  { transform: translateX(-50%) scale(3.5); opacity: 0; }
          100% { transform: translateX(-50%) scale(3.5); opacity: 0; }
        }
        @keyframes rain-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 3 — Visit Scheduler
---------------------------------------------------------------- */
function VisitScheduler() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const [step, setStep] = useState(0)
  const activeDay = 4 // Friday

  useEffect(() => {
    const interval = setInterval(() => setStep(prev => (prev + 1) % 5), 1400)
    return () => clearInterval(interval)
  }, [])

  const cursorPos = (() => {
    switch (step) {
      case 0: return { x: 8, y: 110, opacity: 0 }
      case 1: return { x: 60, y: 60, opacity: 1 }
      case 2: return { x: 60 + activeDay * 36, y: 60, opacity: 1 }
      case 3: return { x: 60 + activeDay * 36, y: 60, opacity: 1 }
      case 4: return { x: 130, y: 130, opacity: 1 }
      default: return { x: 8, y: 110, opacity: 0 }
    }
  })()

  return (
    <div className="relative h-44 w-full bg-white border border-divider rounded-3xl p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">This Week</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-0.5 rounded-full">Open Daily</span>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {days.map((d, idx) => (
          <div key={idx}
            className={`flex flex-col items-center justify-center h-9 rounded-xl text-xs font-medium transition-all duration-300 ${
              step >= 3 && idx === activeDay
                ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30'
                : 'bg-background text-ink'
            }`}>
            <span className="font-mono text-[9px] text-muted">{d}</span>
            <span className="font-display font-semibold text-sm">{idx + 9}</span>
          </div>
        ))}
      </div>

      <button
        className={`w-full py-2.5 rounded-2xl font-medium text-xs transition-all duration-300 ${
          step === 4
            ? 'bg-accent text-white scale-[1.02] shadow-md shadow-accent/30'
            : 'bg-divider/40 text-muted'
        }`}>
        {step >= 3 ? '✓ See you Friday!' : 'Pick your day'}
      </button>

      <div className="absolute pointer-events-none transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          opacity: cursorPos.opacity,
          transform: step === 3 ? 'scale(0.85)' : 'scale(1)',
        }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#1A1A1A" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-500 ${
        scrolled ? 'glass shadow-xl shadow-primary/10' : 'bg-transparent'
      }`}>
        <a href="#home" className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <ChefHat className="h-4.5 w-4.5 text-white" strokeWidth={2.4} style={{ height: '18px', width: '18px' }} />
          </span>
          <span className={`font-display font-bold text-lg transition-colors ${scrolled ? 'text-ink' : 'text-white'}`}>
            Ramen Champ
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                scrolled ? 'text-muted hover:text-ink hover:bg-primary/5' : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a href="#contact"
            className="hidden lg:inline-flex items-center gap-2 magnetic-btn bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-primary/30">
            Visit Us <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button onClick={() => setOpen(true)} className="lg:hidden p-2 rounded-full bg-white/10 backdrop-blur-sm">
            <Menu className={`h-5 w-5 ${scrolled ? 'text-ink' : 'text-white'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 z-[60] bg-deep/90 backdrop-blur-2xl flex flex-col transition-all duration-500 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex items-center justify-between px-6 pt-6">
          <span className="font-display font-bold text-xl text-white">Ramen Champ</span>
          <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-white/10">
            <X className="h-5 w-5 text-white" />
          </button>
        </div>
        <div className="flex flex-col gap-2 mt-10 px-6">
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}
              className="py-4 px-5 rounded-2xl text-white/80 hover:text-white hover:bg-white/10 text-xl font-display font-semibold transition-colors">
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-auto px-6 pb-10">
          <a href="tel:+14084200920" className="flex items-center gap-3 text-white/60 text-sm font-mono">
            <Phone className="h-4 w-4" /> +1 (408) 420-0920
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-cta, .hero-meta', { y: 24, opacity: 0, duration: 0.8, delay: 0.8, stagger: 0.12, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?auto=format&fit=crop&w=1920&q=80"
        alt="Steaming ramen bowl"
        className="absolute inset-0 h-full w-full object-cover brightness-[0.5]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/85 via-deep/45 to-deep/75" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-deep to-transparent" />

      {/* Floating particles */}
      {[0, 1, 2, 3].map(i => (
        <div key={i} className="animate-float absolute top-24 right-16 rounded-full bg-primary/30 blur-sm"
          style={{
            width: `${8 + i * 4}px`,
            height: `${8 + i * 4}px`,
            right: `${64 + i * 24}px`,
            top: `${96 + i * 32}px`,
            animationDelay: `${i * 1.2}s`,
          }} />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-20 min-h-[100dvh] flex flex-col justify-end">
        <p className="hero-meta font-mono text-xs uppercase tracking-[0.25em] text-white/70 mb-6">
          Est. 2021 · 6229 Santa Teresa Blvd, San Jose
        </p>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-[0.95] max-w-5xl">
          <span className="hero-line-1 block">Authentic Ramen,</span>
          <span className="hero-line-2 block font-serif italic font-medium text-primary-light mt-1">
            Made for San Jose.
          </span>
        </h1>
        <p className="hero-meta mt-8 max-w-xl text-white/70 text-base sm:text-lg leading-relaxed">
          Chef-owner Shogo Hara slow-simmers every broth for hours. The Bay Area's only Jiro-style specialist — as featured by KQED — right in your neighborhood.
        </p>
        <div className="hero-cta mt-10 flex flex-wrap gap-3">
          <a href="#menu"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-primary/30">
            Explore Our Menu <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="tel:+14084200920"
            className="magnetic-btn inline-flex items-center gap-2 glass-dark text-white px-6 py-3 rounded-full font-semibold border border-white/15">
            <Phone className="h-4 w-4" /> (408) 420-0920
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="h-10 w-px bg-gradient-to-b from-transparent to-white" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-white">Scroll</span>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Features
---------------------------------------------------------------- */
function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15,
      })
      gsap.from('.feature-heading > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 95%', once: true },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cards = [
    {
      eyebrow: '01 / Our Menu',
      heading: 'Signature Bowls',
      sub: 'Handcrafted daily',
      text: "Each bowl on our menu has a story. From the fan-favorite tonkotsu to the creative tsukemen, every recipe reflects Shogo's years of ramen mastery.",
      Component: RamenShuffler,
    },
    {
      eyebrow: '02 / The Kitchen',
      heading: 'Broth & Craft',
      sub: 'Slow-simmered, never rushed',
      text: 'Our broths take hours — not minutes. Rich, layered, and deeply flavored. Reviewers consistently call it the best tonkotsu in the South Bay.',
      Component: BrothDrops,
    },
    {
      eyebrow: '03 / Visit',
      heading: 'Open Daily',
      sub: 'Lunch & dinner',
      text: 'Seven days a week, twice a day. Walk in anytime during service — no reservations needed. We save a seat for everyone.',
      Component: VisitScheduler,
    },
  ]

  return (
    <section id="menu" ref={sectionRef} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="feature-heading max-w-3xl mb-16 sm:mb-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ What we do best</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            Crafted with care.
            <span className="block font-serif italic font-medium text-primary-dark mt-1">Every bowl.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <article key={idx}
              className="feature-card group relative bg-surface border border-divider rounded-5xl p-7 hover:border-primary/40 transition-colors duration-500 shadow-sm hover:shadow-xl hover:shadow-primary/10">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{card.eyebrow}</span>
                <ArrowUpRight className="h-5 w-5 text-ink/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" strokeWidth={1.8} />
              </div>
              <card.Component />
              <div className="mt-6">
                <h3 className="font-display font-bold text-2xl text-ink leading-tight">{card.heading}</h3>
                <p className="font-serif italic text-primary-dark text-sm mt-1">{card.sub}</p>
                <p className="text-muted text-[15px] mt-4 leading-relaxed">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Pillars
---------------------------------------------------------------- */
function Pillars() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="story" ref={ref} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/12 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-24 transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary-dark mb-5">╱ Why Ramen Champ</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              The numbers behind
              <span className="block font-serif italic font-medium text-primary-dark">the love.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-right">
            Four years of craft, hundreds of returning regulars, and a menu built on years of ramen mastery. Not marketing — just what we serve every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-primary/5">
          {PILLARS.map((p, i) => (
            <article key={i}
              style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }}
              className={`pillar-card relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{p.n} / {p.title}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>
              <div className="flex items-end gap-1 leading-none">
                <span className="font-display font-extrabold text-[6rem] sm:text-[8rem] md:text-[9rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp end={p.end} duration={1800 + i * 200} />
                </span>
                <span className="font-serif italic font-medium text-4xl sm:text-5xl md:text-6xl text-primary-dark mb-3 sm:mb-4">{p.suffix}</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-dark mt-5">{p.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{p.desc}</p>
              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }} />
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — Sticky Stack
---------------------------------------------------------------- */
function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top top+=100',
            end: '+=500',
            scrub: 1,
          },
          scale: 0.92,
          filter: 'blur(6px) saturate(0.7)',
          opacity: 0.5,
          ease: 'none',
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={containerRef} className="relative px-4 sm:px-6 py-20">
      <div className="max-w-7xl mx-auto mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ The Ramen Champ Experience</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          Three moments.
          <span className="block font-serif italic font-medium text-primary-dark">One perfect meal.</span>
        </h2>
      </div>

      <div className="space-y-8">
        {STEPS.map((step, idx) => (
          <article key={idx}
            className="protocol-card sticky top-24 sm:top-28 mx-auto max-w-6xl bg-gradient-to-br from-surface to-background border border-divider rounded-6xl overflow-hidden shadow-2xl shadow-primary/5">
            <div className="grid lg:grid-cols-5 gap-0 min-h-[60vh] lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{step.meta}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2.5 py-1 rounded-full">
                    Ramen Champ
                  </span>
                </div>
                <div className="my-12">
                  <span className="font-display font-extrabold text-[7rem] sm:text-[10rem] leading-none text-primary/12 -mb-4 block">
                    {step.num}
                  </span>
                  <h3 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="font-serif italic text-primary-dark text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                </div>
                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg">{step.text}</p>
              </div>
              <div className="lg:col-span-2 relative overflow-hidden min-h-[300px] lg:min-h-full bg-deep">
                <img src={step.image} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-deep/15" />
                <div className="absolute top-5 left-5 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5 shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Step {step.num}</span>
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-white/70">
                  {step.num} / Ramen Champ
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services Grid
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden rounded-t-6xl">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ Full Menu</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
              Every bowl, every bite,
              <span className="block font-serif italic font-medium text-primary">under one roof.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-md text-base leading-relaxed">
            From Tokyo Jiro-style ramen to crispy karaage, broiled unagi, and house matcha — a full Japanese kitchen in South San Jose.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-4xl overflow-hidden">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i}
                className="svc-tile group bg-deep p-7 sm:p-9 hover:bg-white/[0.02] transition-colors duration-500 relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-5 w-5 text-primary group-hover:text-white" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl mb-3">{svc.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{svc.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust Signals
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const badges = [
    {
      Icon: ShieldCheck,
      title: 'KQED Featured',
      text: "Bay Area public media called Ramen Champ the only Bay Area specialist in authentic Tokyo Jiro-style ramen — and praised the tonkotsu and mazesoba as top of the line.",
    },
    {
      Icon: Award,
      title: "Yelp Top 10",
      text: "Repeatedly ranked among San Jose's Top 10 Best Ramen across multiple Yelp updates including June 2025, January 2026, and June 2026.",
    },
    {
      Icon: Clock,
      title: 'Open 7 Days',
      text: 'Lunch and dinner service every day of the week. Find us on Santa Teresa Blvd in South San Jose — high chairs available, walk-ins welcome.',
    },
  ]

  return (
    <section ref={ref} className="relative py-14 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Why trust us</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink mt-3 tracking-tight">
            More than a bowl.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {badges.map(({ Icon, title, text }, i) => (
            <div key={i}
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
              className={`bg-white border border-divider rounded-4xl p-6 hover:border-primary/40 transition-all duration-700 ease-out shadow-sm ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}>
              <Icon className="h-6 w-6 text-primary mb-3" strokeWidth={1.8} />
              <h3 className="font-display font-bold text-lg text-ink mb-1.5">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="#contact"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-primary/30">
            Find Us <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact Form
---------------------------------------------------------------- */
function Field({ label, type = 'text', required, value, onChange, placeholder }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
        {label} {required && '*'}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body"
      />
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle')
  const dropRef = useRef(null)

  const handleSubmit = e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  const handleFiles = newFiles => {
    setFiles(prev => [...prev, ...Array.from(newFiles)].slice(0, 5))
  }

  const HOURS = [
    { days: 'Mon – Thu', lunch: '11:30 AM – 1:30 PM', dinner: '5:30 – 8:30 PM' },
    { days: 'Fri – Sat', lunch: '11:30 AM – 2:00 PM', dinner: '5:30 – 9:00 PM' },
    { days: 'Sunday',    lunch: '11:30 AM – 2:00 PM', dinner: '5:30 – 8:00 PM' },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Contact</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
              Come find us,
              <span className="block font-serif italic font-medium text-primary-dark">or reach out.</span>
            </h2>
            <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">
              Drop us a message, call us, or just walk in. We're open every day for lunch and dinner.
            </p>

            <div className="mt-10 space-y-4">
              <a href="tel:+14084200920" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Phone className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Call us</span>
                  <span className="font-display font-semibold text-ink text-lg">(408) 420-0920</span>
                </span>
              </a>

              <a href="mailto:akinaifoods@gmail.com" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Mail className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Email</span>
                  <span className="font-display font-semibold text-ink text-lg">akinaifoods@gmail.com</span>
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Find us</span>
                  <span className="font-display font-semibold text-ink text-lg">6229 Santa Teresa Blvd, San Jose</span>
                </span>
              </div>
            </div>

            {/* Hours */}
            <div className="mt-10 p-5 rounded-3xl bg-primary/5 border border-primary/15">
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary-dark mb-4">Hours</p>
              <div className="space-y-3">
                {HOURS.map((h, i) => (
                  <div key={i} className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs text-muted min-w-[70px]">{h.days}</span>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-ink">{h.lunch}</div>
                      <div className="text-sm font-semibold text-ink">{h.dinner}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-surface border border-divider rounded-5xl p-7 sm:p-10 shadow-xl shadow-primary/5">
              {status !== 'sent' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" required value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Shogo" />
                    <Field label="Email" type="email" required value={form.email} onChange={v => setForm({ ...form, email: v })} placeholder="you@example.com" />
                    <Field label="Phone" type="tel" value={form.phone} onChange={v => setForm({ ...form, phone: v })} placeholder="(408) 555-0100" />
                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Subject</label>
                      <input
                        type="text"
                        placeholder="Reservation, catering, etc."
                        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      required rows={5}
                      placeholder="Tell us how we can help — reservation size, dietary needs, catering inquiries..."
                      className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body"
                    />
                  </div>

                  {/* File upload */}
                  <div ref={dropRef}
                    onDragOver={e => { e.preventDefault(); dropRef.current?.classList.add('!border-primary', '!bg-primary/5') }}
                    onDragLeave={() => { dropRef.current?.classList.remove('!border-primary', '!bg-primary/5') }}
                    onDrop={e => { e.preventDefault(); dropRef.current?.classList.remove('!border-primary', '!bg-primary/5'); handleFiles(e.dataTransfer.files) }}
                    className="mt-5 border-2 border-dashed border-divider rounded-3xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <input type="file" multiple id="file-up" className="hidden" onChange={e => handleFiles(e.target.files)} accept="image/*" />
                    <label htmlFor="file-up" className="cursor-pointer block">
                      <Upload className="h-6 w-6 mx-auto text-primary-dark mb-2" />
                      <p className="font-display font-semibold text-ink text-sm">Attach a photo (optional)</p>
                      <p className="text-xs text-muted mt-1">Click or drag files here — max 5 images</p>
                      {files.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 justify-center">
                          {files.map((f, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-dark text-xs px-3 py-1.5 rounded-full font-mono">
                              <CheckCircle2 className="h-3 w-3" />
                              {f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">Fields with * are required. We'll reply within 24 hours.</p>
                    <button type="submit" disabled={status === 'sending'}
                      className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50">
                      {status === 'sending' ? 'Sending…' : 'Send Message'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary-dark" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink mb-3">Message received!</h3>
                  <p className="text-muted max-w-md mx-auto">
                    We'll get back to you as soon as possible. In the meantime, come visit us — walk-ins always welcome.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-deep text-white rounded-t-6xl mt-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/20 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        {/* Top tagline */}
        <div className="border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            Ramen worth
            <span className="font-serif italic font-medium text-primary block">coming back for.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-white/50 max-w-md">
              Family-run ramen shop in South San Jose. Slow-simmered broth, authentic Japanese flavors, and a warm welcome — since 2021.
            </p>
            <a href="#contact"
              className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full self-start sm:self-auto">
              Visit Us <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
                <ChefHat className="h-5 w-5 text-white" strokeWidth={2.4} />
              </span>
              <span className="font-display font-bold text-lg">Ramen Champ</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              The Bay Area's authentic Jiro-style ramen specialist. Chef-owner Shogo Hara. Open daily for lunch and dinner.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mt-6">
              Est. 2021 · San Jose, CA
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Menu</p>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 4).map((s, i) => (
                <li key={i}>
                  <a href="#menu" className="text-white/65 hover:text-primary transition text-sm">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Navigate</p>
            <ul className="space-y-2.5">
              <li><a href="#story" className="text-white/65 hover:text-primary transition text-sm">Our Story</a></li>
              <li><a href="#experience" className="text-white/65 hover:text-primary transition text-sm">Experience</a></li>
              <li><a href="#contact" className="text-white/65 hover:text-primary transition text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Find Us</p>
            <ul className="space-y-2.5">
              <li>
                <a href="tel:+14084200920" className="text-white/65 hover:text-primary transition text-sm">(408) 420-0920</a>
              </li>
              <li>
                <a href="mailto:akinaifoods@gmail.com" className="text-white/65 hover:text-primary transition text-sm">akinaifoods@gmail.com</a>
              </li>
              <li className="text-white/65 text-sm">6229 Santa Teresa Blvd</li>
              <li className="text-white/65 text-sm">San Jose, CA 95119</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">
              Kitchen Open · Walk-ins Welcome
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50 text-xs font-mono">
            <Link to="/privacy" className="hover:text-primary transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition">Terms</Link>
            <span>© 2026 Ramen Champ</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
