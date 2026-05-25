import Link from 'next/link'
import { Home, Building2, Factory, Wrench, ArrowRight, Zap, TrendingDown, Shield } from 'lucide-react'

const services = [
  {
    Icon: Home,
    title: 'Residential Solar',
    sub: 'For Homes & Apartments',
    range: '1 kW – 10 kW',
    desc: 'Install rooftop solar at your home with up to 60% government subsidy. Enjoy 300 free electricity units and a permanently zero electricity bill.',
    stats: [
      { v:'60%',  l:'Max Subsidy'  },
      { v:'₹0',   l:'Monthly Bill' },
      { v:'300',  l:'Free Units'   },
    ],
    headerFrom: '#FFF7ED', headerTo: '#FFEDD5',
    ring: 'rgba(217,119,6,0.14)',
    ring2: 'rgba(217,119,6,0.07)',
    iconBg: 'linear-gradient(135deg,#FEF3C7,#FDE68A)',
    iconShadow: 'rgba(217,119,6,0.25)',
    iconColor: '#D97706',
    tc: 'text-solar',
    tagBg: 'bg-solar-pale border-solar/20',
    tagText: 'text-amber-800',
    hoverBorder: 'hover:border-solar/30',
    accentBar: 'linear-gradient(90deg,#F59E0B,#EA580C)',
  },
  {
    Icon: Building2,
    title: 'Commercial Solar',
    sub: 'Offices, Malls & Hotels',
    range: '10 kW – 500 kW',
    desc: 'Slash your business electricity costs by up to 80%. Our commercial solar systems pay for themselves in 3–4 years with guaranteed output.',
    stats: [
      { v:'80%',  l:'Cost Reduction' },
      { v:'3–4y', l:'Payback Period' },
      { v:'Free', l:'Load Analysis'  },
    ],
    headerFrom: '#FFF5F5', headerTo: '#FFE4E1',
    ring: 'rgba(234,88,12,0.14)',
    ring2: 'rgba(234,88,12,0.07)',
    iconBg: 'linear-gradient(135deg,#FEE2E2,#FECACA)',
    iconShadow: 'rgba(234,88,12,0.25)',
    iconColor: '#EA580C',
    tc: 'text-fire',
    tagBg: 'bg-fire-pale border-fire/20',
    tagText: 'text-red-800',
    hoverBorder: 'hover:border-fire/30',
    accentBar: 'linear-gradient(90deg,#EA580C,#DC2626)',
  },
  {
    Icon: Factory,
    title: 'Industrial Solar',
    sub: 'Factories & Warehouses',
    range: '500 kW & Above',
    desc: 'Large-scale solar power plants that eliminate power cuts permanently and deliver the highest ROI of any industrial energy solution available.',
    stats: [
      { v:'90%',  l:'Energy Savings' },
      { v:'2–3y', l:'Payback Period' },
      { v:'24/7', l:'O&M Support'    },
    ],
    headerFrom: '#F0FDF9', headerTo: '#CCFBF1',
    ring: 'rgba(15,118,110,0.14)',
    ring2: 'rgba(15,118,110,0.07)',
    iconBg: 'linear-gradient(135deg,#CCFBF1,#99F6E4)',
    iconShadow: 'rgba(15,118,110,0.25)',
    iconColor: '#0F766E',
    tc: 'text-moss',
    tagBg: 'bg-moss-pale border-moss/20',
    tagText: 'text-teal-800',
    hoverBorder: 'hover:border-moss/30',
    accentBar: 'linear-gradient(90deg,#0F766E,#14B8A6)',
  },
  {
    Icon: Wrench,
    title: 'AMC & Maintenance',
    sub: 'All System Sizes',
    range: 'Any Existing System',
    desc: 'Annual maintenance contracts to keep your solar system at peak performance. Quarterly inspections, panel cleaning, and emergency support included.',
    stats: [
      { v:'30%+', l:'Yield Boost'    },
      { v:'Qtly', l:'Inspections'   },
      { v:'24/7', l:'Emergency Help' },
    ],
    headerFrom: '#FAFAF9', headerTo: '#F5F0E8',
    ring: 'rgba(120,113,108,0.12)',
    ring2: 'rgba(120,113,108,0.06)',
    iconBg: 'linear-gradient(135deg,#E7E5E4,#D6D3D1)',
    iconShadow: 'rgba(120,113,108,0.20)',
    iconColor: '#57534E',
    tc: 'text-graphite',
    tagBg: 'bg-sand border-black/10',
    tagText: 'text-stone-700',
    hoverBorder: 'hover:border-black/20',
    accentBar: 'linear-gradient(90deg,#78716C,#A8A29E)',
  },
]

/* Mini illustrated header for each card */
function CardHeader({ service }) {
  const { Icon, headerFrom, headerTo, ring, ring2, iconBg, iconShadow, iconColor, accentBar } = service
  return (
    <div
      className="relative h-44 flex items-center justify-center overflow-hidden flex-shrink-0"
      style={{ background:`linear-gradient(145deg, ${headerFrom}, ${headerTo})` }}
    >
      {/* Accent bar top */}
      <div className="absolute top-0 inset-x-0 h-[3px]" style={{ background: accentBar }} />

      {/* Decorative concentric rings */}
      <div
        className="absolute w-52 h-52 rounded-full border-2"
        style={{ borderColor: ring }}
      />
      <div
        className="absolute w-36 h-36 rounded-full border"
        style={{ borderColor: ring }}
      />
      <div
        className="absolute w-20 h-20 rounded-full"
        style={{ background: ring2 }}
      />

      {/* Decorative dot grid top-right */}
      <div className="absolute top-4 right-5 grid grid-cols-4 gap-1.5">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="w-1 h-1 rounded-full"
            style={{ background: ring, opacity: 0.6 + (i % 3) * 0.2 }}
          />
        ))}
      </div>

      {/* Icon circle */}
      <div
        className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{
          background: iconBg,
          boxShadow: `0 8px 28px ${iconShadow}`,
        }}
      >
        <Icon strokeWidth={1.8} style={{ width:28, height:28, color: iconColor }} />
      </div>
    </div>
  )
}

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="sec-divider mb-0" />

      {/* Soft background orb */}
      <div
        className="absolute -right-20 -top-20 w-96 h-96 rounded-full pointer-events-none"
        style={{ background:'radial-gradient(circle, rgba(217,119,6,0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* ── Section Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 badge-solar rounded-full px-4 py-1.5 mb-5">
              <Zap className="w-3 h-3 text-solar" fill="currentColor" />
              <span className="text-[10px] font-body font-bold tracking-[0.18em] uppercase text-amber-800">
                Our Services
              </span>
            </div>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-ink leading-[1.08]">
              A Solar Solution<br />
              <span className="solar-text">For Every Need</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 flex-shrink-0">
            <p className="text-graphite text-sm font-body max-w-xs lg:text-right">
              From a single home to a large factory — we design, install, and maintain the right system for you.
            </p>
            <Link
              href="/services"
              className="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm self-start lg:self-auto"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* ── Card Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => {
            const { Icon, title, sub, range, desc, stats, tc, tagBg, tagText, hoverBorder } = service
            return (
              <Link
                key={title}
                href="/services"
                className={`group flex flex-col rounded-2xl overflow-hidden border border-black/[0.06] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,0,0,0.10)] ${hoverBorder}`}
                style={{ boxShadow:'0 2px 12px rgba(0,0,0,0.05)' }}
              >
                {/* Illustrated top */}
                <CardHeader service={service} />

                {/* Card body */}
                <div className="flex flex-col flex-1 p-5">

                  {/* Capacity range tag */}
                  <div className={`inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full border text-[10px] font-body font-semibold tracking-wide mb-3 ${tagBg} ${tagText}`}>
                    <span>{range}</span>
                  </div>

                  {/* Title */}
                  <h3 className={`font-display font-black text-lg leading-tight mb-1 ${tc}`}>
                    {title}
                  </h3>
                  <p className="text-pebble text-[11px] font-body mb-3">{sub}</p>

                  {/* Description */}
                  <p className="text-graphite text-sm font-body leading-relaxed mb-5 flex-1">
                    {desc}
                  </p>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-1.5 mb-5">
                    {stats.map(({ v, l }) => (
                      <div
                        key={l}
                        className="rounded-xl py-2.5 px-1 text-center"
                        style={{ background:'rgba(0,0,0,0.025)' }}
                      >
                        <p className={`font-display font-black text-sm leading-none ${tc}`}>{v}</p>
                        <p className="text-pebble text-[10px] font-body mt-0.5">{l}</p>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className={`flex items-center gap-1.5 text-xs font-display font-bold ${tc} group-hover:gap-3 transition-all duration-300 mt-auto`}>
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* ── Bottom assurance strip ── */}
        <div className="mt-10 rounded-2xl border border-black/[0.06] bg-white p-5 flex flex-wrap items-center justify-between gap-4"
          style={{ boxShadow:'0 2px 12px rgba(0,0,0,0.04)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-solar-pale border border-solar/20 flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-solar" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-display font-bold text-ink text-sm">All installations backed by a 25-year manufacturer warranty</p>
              <p className="text-pebble text-xs font-body">Zero-risk investment — we handle everything from permits to subsidy paperwork.</p>
            </div>
          </div>
          <Link
            href="/contact"
            className="btn-solar inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm flex-shrink-0"
            style={{ boxShadow:'0 6px 20px rgba(217,119,6,0.25)' }}
          >
            Get Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  )
}