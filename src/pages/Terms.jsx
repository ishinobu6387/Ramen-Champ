import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background py-20 px-6 sm:px-10">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-primary font-mono text-sm mb-12 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Ramen Champ
        </Link>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink tracking-tight mb-4">Terms of Use</h1>
        <p className="font-mono text-xs text-muted uppercase tracking-widest mb-12">Last updated: June 2026</p>
        <div className="space-y-6 leading-relaxed text-muted">
          <p>By using this website you agree to these terms. The site is provided for informational purposes about Ramen Champ restaurant located at 6229 Santa Teresa Blvd, San Jose, CA 95119.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-3">Use of This Website</h2>
          <p>You may use this website for lawful purposes only. You may not reproduce or redistribute any content without prior written permission from Ramen Champ.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-3">Disclaimer</h2>
          <p>Menu items, hours, and prices are subject to change. Please call us at (408) 420-0920 or email akinaifoods@gmail.com to confirm current availability.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-3">Contact</h2>
          <p>Questions? <a href="mailto:akinaifoods@gmail.com" className="text-primary hover:underline">akinaifoods@gmail.com</a></p>
        </div>
      </div>
    </div>
  )
}
