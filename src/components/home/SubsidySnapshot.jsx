import Link from 'next/link'
import { CheckCircle2, ArrowRight, ExternalLink, Landmark, Zap, TrendingDown } from 'lucide-react'

const perks = [
  'Scheme covers 1 crore households nationwide',
  '300 free electricity units every month',
  'Central subsidy up to ₹78,000 per household',
  'Additional UP state subsidy of ₹15,000–₹30,000',
  'Sell surplus electricity via net metering',
  'Solar loans at just 7% interest — no collateral',
]

const plans = [
  {
    kw: '1 kW', cost: '₹75,000',
    central: '₹30,000', state: '₹15,000', totalSub: '₹45,000',
    final: '₹30,000', pct: '60%',
    popular: false, units: '~90 units/mo',
  },
  {
    kw: '2 kW', cost: '₹1,40,000',
    central: '₹60,000', state: '₹30,000', totalSub: '₹90,000',
    final: '₹50,000', pct: '64%',
    popular: true, units: '~180 units/mo',
  },
  {
    kw: '3 kW', cost: '₹1,95,000',
    central: '₹78,000', state: '₹30,000', totalSub: '₹1,08,000',
    final: '₹87,000', pct: '55%',
    popular: false, units: '~300 units/mo',
  },
  {
    kw: '5 kW', cost: '₹3,00,000',
    central: '₹78,000', state: '₹30,000', totalSub: '₹1,08,000',
    final: '₹1,92,000', pct: '36%',
    popular: false, units: '~500 units/mo',
  },
]

/* ── Individual subsidy card ── */
function SubsidyCard({ plan }) {
  const { kw, cost, central, state, totalSub, final, pct, popular, units } = plan

  return (
    <div
      className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
        popular
          ? 'shadow-[0_8px_32px_rgba(217,119,6,0.20)]'
          : 'shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.10)]'
      }`}
      style={{
        border: popular ? '1.5px solid rgba(217,119,6,0.35)' : '1px solid rgba(0,0,0,0.07)',
        background: popular
          ? 'linear-gradient(150deg,#FFFBEB 0%,#FFFFFF 100%)'
          : '#FFFFFF',
      }}
    >
      {/* Most popular ribbon */}
      {popular && (
        <div
          className="py-1.5 text-center text-[10px] font-body font-bold tracking-[0.16em] uppercase text-white flex-shrink-0"
          style={{ background: 'linear-gradient(90deg,#F59E0B,#EA580C)' }}
        >
          ⭐ Most Popular
        </div>
      )}

      <div className={`flex flex-col flex-1 p-5 ${popular ? '' : 'pt-5'}`}>

        {/* Top: kW + save badge */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p
              className="font-display font-black leading-none"
              style={{
                fontSize: '1.9rem',
                background: popular
                  ? 'linear-gradient(135deg,#D97706,#EA580C)'
                  : undefined,
                WebkitBackgroundClip: popular ? 'text' : undefined,
                WebkitTextFillColor: popular ? 'transparent' : undefined,
                color: popular ? undefined : '#1C1917',
              }}
            >
              {kw}
            </p>
            <p className="text-pebble text-[11px] font-body mt-0.5">{units}</p>
          </div>
          <span
            className="text-[11px] font-body font-bold px-2.5 py-1 rounded-full flex-shrink-0 mt-0.5"
            style={{
              background: '#F0FDF4',
              border: '1px solid #BBF7D0',
              color: '#15803D',
            }}
          >
            Save {pct}
          </span>
        </div>

        {/* Cost breakdown */}
        <div
          className="rounded-xl p-3.5 mb-4 space-y-2"
          style={{ background: 'rgba(0,0,0,0.024)', border: '1px solid rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-pebble text-xs font-body">System Cost</span>
            <span className="text-graphite text-xs font-body line-through opacity-70">{cost}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-body" style={{ color: '#D97706' }}>
              Central Subsidy
            </span>
            <span className="text-xs font-body font-semibold" style={{ color: '#D97706' }}>
              − {central}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-body" style={{ color: '#EA580C' }}>
              State Subsidy (UP)
            </span>
            <span className="text-xs font-body font-semibold" style={{ color: '#EA580C' }}>
              − {state}
            </span>
          </div>
          {/* Divider */}
          <div className="pt-2 mt-1 border-t border-black/[0.06] flex items-center justify-between">
            <span className="text-[11px] font-body font-bold text-graphite">Total Saved</span>
            <span className="text-[11px] font-body font-bold text-green-700">{totalSub}</span>
          </div>
        </div>

        {/* Final price */}
        <div
          className="rounded-xl px-4 py-3 flex items-center justify-between mt-auto"
          style={{
            background: popular
              ? 'linear-gradient(135deg,rgba(254,243,199,0.7),rgba(255,237,213,0.5))'
              : 'rgba(0,0,0,0.022)',
            border: popular
              ? '1px solid rgba(217,119,6,0.18)'
              : '1px solid rgba(0,0,0,0.05)',
          }}
        >
          <div>
            <p className="text-pebble text-[10px] font-body uppercase tracking-wide">You Pay</p>
            <p className="font-display font-black text-xl text-ink leading-none mt-0.5">{final}</p>
          </div>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: popular
                ? 'linear-gradient(135deg,#F59E0B,#EA580C)'
                : 'rgba(0,0,0,0.06)',
            }}
          >
            <TrendingDown
              className="w-4 h-4"
              style={{ color: popular ? 'white' : '#78716C' }}
              strokeWidth={2.5}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Main section ── */
export default function SubsidySnapshot() {
  return (
    <section className="py-24 bg-sand relative overflow-hidden">
      <div className="sec-divider mb-0" />

      {/* Background orb */}
      <div
        className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(234,88,12,0.05) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -top-16 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* ── Left: Info ── */}
          <div className="lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 badge-solar rounded-full px-4 py-1.5 mb-6">
              <Landmark className="w-3.5 h-3.5 text-solar" />
              <span className="text-xs font-body font-medium text-amber-800">
                PM Surya Ghar Muft Bijli Yojana
              </span>
            </div>

            <h2 className="font-display font-black text-4xl lg:text-5xl text-ink leading-tight mb-5">
              60% Subsidy Straight<br />
              <span className="solar-text">From The Government</span>
            </h2>

            <p className="text-graphite text-base font-body leading-relaxed mb-8">
              India's flagship solar scheme — Novasun Solar handles the entire
              application process for you, completely free of charge.
            </p>

            <ul className="space-y-2.5 mb-8">
              {perks.map(p => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-graphite font-body">
                  <CheckCircle2
                    className="w-4 h-4 text-solar mt-0.5 flex-shrink-0"
                    strokeWidth={2}
                  />
                  {p}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/subsidy"
                className="btn-solar inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm"
              >
                View Full Details <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://pmsuryagarh.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm"
              >
                Apply Online <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* ── Right: Cards ── */}
          <div>

            {/* Header strip */}
            <div
              className="rounded-2xl px-5 py-4 mb-4 flex items-center justify-between"
              style={{
                background: 'linear-gradient(135deg,#1C1917,#292524)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              }}
            >
              <div>
                <p
                  className="text-[10px] font-body uppercase tracking-[0.18em] mb-0.5"
                  style={{ color: 'rgba(255,255,255,0.45)' }}
                >
                  Subsidy at a Glance
                </p>
                <p className="text-white font-display font-bold text-sm">
                  Central + UP State subsidy combined
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p
                  className="font-display font-black text-2xl leading-none"
                  style={{
                    background: 'linear-gradient(135deg,#F59E0B,#EA580C)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  ₹78K
                </p>
                <p
                  className="text-[10px] font-body mt-0.5"
                  style={{ color: 'rgba(255,255,255,0.40)' }}
                >
                  Max Subsidy
                </p>
              </div>
            </div>

            {/* 2×2 card grid — responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plans.map(plan => (
                <SubsidyCard key={plan.kw} plan={plan} />
              ))}
            </div>

            {/* Footer note */}
            <div
              className="mt-4 rounded-xl px-4 py-3 flex items-start gap-2.5"
              style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.05)' }}
            >
              <Zap className="w-3.5 h-3.5 text-solar mt-0.5 flex-shrink-0" fill="currentColor" />
              <p className="text-pebble text-xs font-body leading-relaxed">
                * Prices are approximate and may vary by location and panel brand.{' '}
                <Link href="/contact" className="text-solar font-semibold hover:underline underline-offset-2">
                  Contact us for an exact quote.
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}