import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background py-20 px-6 sm:px-10">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-primary font-mono text-sm mb-12 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Ramen Champ
        </Link>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink tracking-tight mb-4">Privacy Policy</h1>
        <p className="font-mono text-xs text-muted uppercase tracking-widest mb-12">Last updated: June 2026</p>
        <div className="prose prose-sm max-w-none text-muted space-y-6 leading-relaxed">
          <p>Ramen Champ ("we", "us") operates the website ramenchamp.com. This page informs you of our policies regarding the collection and use of personal information.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-3">Information We Collect</h2>
          <p>We collect information you voluntarily provide through our contact form, including your name, email address, and message. We do not sell or share this information with third parties for marketing purposes.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-3">How We Use Your Information</h2>
          <p>Contact form submissions are used solely to respond to your inquiry. We may contact you by email or phone to follow up on your request.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-3">Contact Us</h2>
          <p>Questions about this privacy policy? Email us at <a href="mailto:akinaifoods@gmail.com" className="text-primary hover:underline">akinaifoods@gmail.com</a>.</p>
        </div>
      </div>
    </div>
  )
}
