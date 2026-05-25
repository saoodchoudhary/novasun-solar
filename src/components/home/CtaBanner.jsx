import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-graphite to-ink" />
      <div className="absolute inset-0 gridbg opacity-20" />
      <div className="absolute -right-20 -top-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.12) 0%, transparent 65%)' }} />
      <div className="absolute -left-20 bottom-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(234,88,12,0.08) 0%, transparent 65%)' }} />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-28 text-center">
        <p className="text-white/30 text-xs font-body uppercase tracking-widest mb-6">Get Started Today</p>
        <h2 className="font-display font-black text-4xl lg:text-6xl text-white mb-6 leading-tight">
          Book Your Free<br /><span className="solar-text">Site Survey Today</span>
        </h2>
        <p className="text-white/45 text-lg font-body max-w-2xl mx-auto mb-10">
          Our expert team visits your property, assesses your roof, and provides a
          detailed solar report — completely free, with zero commitment.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-solar inline-flex items-center gap-2 px-10 py-4 rounded-full text-base">
            Get Free Quote <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="tel:+918866055333"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-base border border-white/20 text-white/70 hover:border-solar/50 hover:text-solar transition-all font-display font-semibold">
            <Phone className="w-5 h-5" /> +91 88660 55333
          </a>
        </div>
      </div>
    </section>
  )
}