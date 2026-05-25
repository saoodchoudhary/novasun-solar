import Link from 'next/link'
import { ArrowRight, Download, Zap, CheckCircle2, Star } from 'lucide-react'

/* ════════════════════════════════
   Animated Sun with CSS Rays
════════════════════════════════ */
function AnimatedSun() {
  return (
    <div className="relative flex items-center justify-center w-52 h-52">

      {/* Outer warm glow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(251,191,36,0.30) 0%, rgba(234,88,12,0.08) 55%, transparent 78%)',
          transform: 'scale(1.45)',
        }}
      />

      {/* Dashed orbit ring */}
      <div
        className="absolute w-44 h-44 rounded-full border-2 border-dashed border-solar/20 animate-spin-ccw"
        style={{ animationDuration: '28s' }}
      />

      {/* Spinning ray container */}
      <div
        className="absolute w-40 h-40 animate-spin-cw"
        style={{ animationDuration: '14s' }}
      >
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              width: i % 2 === 0 ? '4px' : '3px',
              height: i % 2 === 0 ? '36px' : '24px',
              borderRadius: '99px',
              background:
                i % 2 === 0
                  ? 'linear-gradient(to top, rgba(245,158,11,0.95), rgba(234,88,12,0.3), transparent)'
                  : 'linear-gradient(to top, rgba(251,191,36,0.6), transparent)',
              top: '50%',
              left: '50%',
              transformOrigin: '50% 100%',
              transform: `rotate(${i * 30}deg) translateX(-50%) translateY(-145%)`,
            }}
          />
        ))}
      </div>

      {/* Sun body — layered circles */}
      <div
        className="relative z-10 w-28 h-28 rounded-full flex items-center justify-center"
        style={{
          background:
            'radial-gradient(circle at 38% 36%, #FFFDE7 0%, #FEF08A 22%, #FCD34D 48%, #F59E0B 76%, #EA580C 100%)',
          boxShadow:
            '0 0 0 6px rgba(253,224,71,0.20), 0 0 40px rgba(245,158,11,0.50), 0 0 90px rgba(245,158,11,0.18)',
        }}
      >
        {/* Gleam highlight */}
        <div
          className="absolute top-4 left-5 w-6 h-4 rounded-full"
          style={{ background: 'rgba(255,255,255,0.38)', filter: 'blur(4px)' }}
        />
        <Zap className="w-9 h-9 text-white relative z-10 drop-shadow-lg" fill="currentColor" />
      </div>
    </div>
  )
}

/* ════════════════════════════════
   SVG Rooftop + Solar Panels
════════════════════════════════ */
function RooftopIllustration() {
  const gridV = [72, 104, 136]   // vertical grid lines on left roof
  const gridH = [86, 103, 120]   // horizontal grid lines on left roof
  const grassX = [28, 68, 115, 175, 230, 272, 295]

  return (
    <svg
      viewBox="0 0 320 225"
      className="w-full max-w-[300px] drop-shadow-xl"
      aria-label="House with solar panels on the roof"
    >
      <defs>
        {/* Clip panels to left roof triangle */}
        <clipPath id="left-roof">
          <polygon points="40,125 162,55 162,125" />
        </clipPath>

        <linearGradient id="sky-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#DBEAFE" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FAF7F0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="panel-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#1e3360" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="panel-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.09)" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <linearGradient id="ground-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#6EE7B7" />
        </linearGradient>
        <linearGradient id="right-roof-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#B0BEC5" />
        </linearGradient>
        <linearGradient id="wall-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F8FAFC" />
        </linearGradient>
        <linearGradient id="door-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FCD34D" />
        </linearGradient>
      </defs>

      {/* Sky wash */}
      <rect width="320" height="225" fill="url(#sky-g)" />

      {/* ── Left roof — solar panels ── */}
      {/* Panel fill */}
      <polygon points="40,125 162,55 162,125" fill="url(#panel-g)" />
      {/* Grid lines */}
      <g clipPath="url(#left-roof)" stroke="rgba(147,197,253,0.32)" strokeWidth="1">
        {gridV.map(x => <line key={x} x1={x} y1="50" x2={x} y2="130" />)}
        {gridH.map(y => <line key={y} x1="38" y1={y} x2="165" y2={y} />)}
      </g>
      {/* Shine */}
      <polygon points="40,125 162,55 162,125" fill="url(#panel-shine)" />
      {/* Panel border */}
      <polygon
        points="40,125 162,55 162,125"
        fill="none"
        stroke="rgba(30,58,138,0.35)"
        strokeWidth="1.2"
      />

      {/* ── Right roof — plain slate ── */}
      <polygon points="162,55 280,125 162,125" fill="url(#right-roof-g)" />
      <polygon
        points="162,55 280,125 162,125"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1"
      />

      {/* Roof ridge */}
      <line x1="36" y1="125" x2="284" y2="125" stroke="#94A3B8" strokeWidth="2" />
      {/* Overhang shadow strip */}
      <polygon points="36,128 40,125 280,125 284,128" fill="#B0BEC5" opacity="0.7" />

      {/* ── House wall ── */}
      <rect x="58" y="125" width="204" height="84" fill="url(#wall-g)" stroke="#E2E8F0" strokeWidth="1.5" rx="2" />

      {/* ── Left window ── */}
      <rect x="78" y="143" width="50" height="36" fill="#BFDBFE" rx="3" />
      <rect x="78" y="143" width="50" height="36" fill="none" stroke="#93C5FD" strokeWidth="1" rx="3" />
      <line x1="103" y1="143" x2="103" y2="179" stroke="#93C5FD" strokeWidth="0.8" />
      <line x1="78"  y1="161" x2="128" y2="161" stroke="#93C5FD" strokeWidth="0.8" />
      {/* Window sill */}
      <rect x="75" y="179" width="56" height="4" fill="#E2E8F0" rx="1" />

      {/* ── Right window ── */}
      <rect x="192" y="143" width="50" height="36" fill="#BFDBFE" rx="3" />
      <rect x="192" y="143" width="50" height="36" fill="none" stroke="#93C5FD" strokeWidth="1" rx="3" />
      <line x1="217" y1="143" x2="217" y2="179" stroke="#93C5FD" strokeWidth="0.8" />
      <line x1="192" y1="161" x2="242" y2="161" stroke="#93C5FD" strokeWidth="0.8" />
      <rect x="189" y="179" width="56" height="4" fill="#E2E8F0" rx="1" />

      {/* ── Door ── */}
      <rect x="141" y="155" width="38" height="54" fill="url(#door-g)" rx="3" />
      <rect x="141" y="155" width="38" height="54" fill="none" stroke="#F59E0B" strokeWidth="1.2" rx="3" />
      {/* Door arch */}
      <path d="M141,168 Q160,153 179,168" fill="none" stroke="#F59E0B" strokeWidth="1" />
      {/* Knob */}
      <circle cx="173" cy="184" r="3" fill="#D97706" />
      <circle cx="173" cy="184" r="1.5" fill="#FCD34D" />

      {/* ── Ground ── */}
      <rect x="0" y="204" width="320" height="21" fill="url(#ground-g)" rx="6" />
      {/* Grass tufts */}
      {grassX.map(x => (
        <g key={x}>
          <line x1={x}   y1="204" x2={x}   y2="196" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
          <line x1={x+5} y1="204" x2={x+4} y2="197" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1={x-4} y1="204" x2={x-2} y2="197" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}

      {/* ── "Solar Powered" label on right roof ── */}
      <text
        x="221" y="102"
        textAnchor="middle"
        fontSize="7.5"
        fill="#94A3B8"
        fontFamily="system-ui"
        letterSpacing="0.5"
        transform="rotate(28, 221, 102)"
      >
        SOLAR PANELS
      </text>
    </svg>
  )
}

/* ════════════════════════════════
   Energy Flow Line (Sun → Roof)
════════════════════════════════ */
function EnergyFlowLine() {
  return (
    <div className="flex items-center gap-3 py-1">
      <div className="w-16 h-px" style={{ background: 'linear-gradient(90deg, transparent, #F59E0B)' }} />
      <div className="flex items-center gap-1.5">
        <span
          className="w-1.5 h-1.5 rounded-full bg-solar animate-pulse"
          style={{ boxShadow: '0 0 6px rgba(245,158,11,0.8)' }}
        />
        <span className="text-solar text-[9px] font-body font-bold tracking-[0.18em] uppercase">
          Converting Sunlight to Power
        </span>
        <span
          className="w-1.5 h-1.5 rounded-full bg-solar animate-pulse"
          style={{ boxShadow: '0 0 6px rgba(245,158,11,0.8)', animationDelay: '0.5s' }}
        />
      </div>
      <div className="w-16 h-px" style={{ background: 'linear-gradient(90deg, #F59E0B, transparent)' }} />
    </div>
  )
}

/* ════════════════════════════════
   Main Hero
════════════════════════════════ */
export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden bg-cream">

      {/* ══ Background layers ══ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Light sky wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(175deg, rgba(219,234,254,0.35) 0%, rgba(254,243,199,0.15) 40%, transparent 65%)',
          }}
        />
        {/* Grid texture */}
        <div className="absolute inset-0 gridbg opacity-45" />
        {/* Sunrise orb top-right */}
        <div
          className="absolute -top-48 -right-48 w-[780px] h-[780px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(251,191,36,0.18) 0%, rgba(234,88,12,0.05) 48%, transparent 66%)',
          }}
        />
        {/* Spin ring ornament */}
        <div className="absolute -top-16 -right-16 w-[480px] h-[480px]">
          <div className="absolute inset-0  rounded-full border border-solar/7  animate-spin-cw"  style={{animationDuration:'35s'}} />
          <div className="absolute inset-14 rounded-full border border-amber-300/6 animate-spin-ccw" style={{animationDuration:'25s'}} />
        </div>
        {/* Teal orb bottom-left */}
        <div
          className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(15,118,110,0.06) 0%, transparent 68%)',
          }}
        />
        {/* Bottom warm fade */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-sand/30 to-transparent" />
      </div>

      {/* ══ Content ══ */}
      <div className="flex-1 flex items-center">
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 lg:px-8 pt-28 pb-12">
          <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

            {/* ── Left: Copy ── */}
            <div className="max-w-xl">

              {/* Top badge */}
              <div className="inline-flex items-center gap-2 badge-solar rounded-full px-4 py-2 mb-8">
                <Zap className="w-3.5 h-3.5 text-solar" fill="currentColor" />
                <span className="text-xs font-body font-semibold tracking-widest uppercase text-amber-800">
                  PM Surya Ghar Yojana Certified Installer
                </span>
              </div>

              {/* Headline */}
              <h1
                className="font-display font-black text-ink leading-[1.04] mb-6"
                style={{ fontSize: 'clamp(2.7rem, 4.8vw, 4.4rem)' }}
              >
                Power Your Home<br />
                With{' '}
                <span className="relative inline-block solar-text">
                  Sunlight.
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(245,158,11,0.5), rgba(234,88,12,0.25))',
                    }}
                  />
                </span>
                <br />
                Pay{' '}
                <span className="solar-text">Nothing.</span>
              </h1>

              {/* Body */}
              <p className="text-graphite text-[1.05rem] font-body leading-[1.8] mb-10 max-w-md">
                Novasun Solar installs premium rooftop solar systems across Lucknow.
                Claim up to{' '}
                <span className="font-semibold text-ink">60% government subsidy</span>{' '}
                and{' '}
                <span className="font-semibold text-ink">eliminate your electricity bill</span>{' '}
                permanently — with a 25-year manufacturer warranty.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3.5 mb-10">
                <Link
                  href="/contact"
                  className="btn-solar inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm"
                  style={{ boxShadow: '0 8px 30px rgba(217,119,6,0.28)' }}
                >
                  Get Free Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="/brochure.pdf"
                  download
                  className="btn-outline inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm"
                >
                  <Download className="w-4 h-4" /> Download Brochure
                </a>
              </div>

              {/* Trust checklist */}
              <ul className="flex flex-col sm:flex-row flex-wrap gap-y-2.5 gap-x-6">
                {[
                  'Free site survey — no commitment',
                  '25-year manufacturer warranty',
                  '500+ successful installations',
                ].map(t => (
                  <li key={t} className="flex items-center gap-2 text-sm text-graphite font-body">
                    <CheckCircle2 className="w-4 h-4 text-solar flex-shrink-0" strokeWidth={2.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Right: Solar Illustration ── */}
            <div className="relative hidden lg:flex flex-col items-center">

              {/* Animated sun */}
              <AnimatedSun />

              {/* Energy flow label */}
              <EnergyFlowLine />

              {/* House with solar panels */}
              <div className="relative">
                <RooftopIllustration />

                {/* Floating badge — Google stars */}
                <div
                  className="absolute -top-4 -right-8 bg-white rounded-2xl border border-amber-200 px-4 py-3 text-center animate-float shadow-lg"
                  style={{
                    animationDelay: '0.4s',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.09)',
                  }}
                >
                  <div className="flex justify-center gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-solar-bright" fill="currentColor" />
                    ))}
                  </div>
                  <p className="font-display font-black text-lg text-ink leading-none">5.0</p>
                  <p className="text-pebble text-[10px] font-body mt-0.5">Google Rating</p>
                </div>

                {/* Floating badge — Installs */}
                <div
                  className="absolute -bottom-4 -left-8 bg-white rounded-2xl border border-fire/15 px-4 py-3 text-center animate-float shadow-lg"
                  style={{
                    animationDelay: '1.1s',
                    boxShadow: '0 8px 24px rgba(234,88,12,0.12)',
                  }}
                >
                  <p className="font-display font-black text-lg text-fire leading-none">500+</p>
                  <p className="text-pebble text-[10px] font-body mt-0.5">Installs Done</p>
                </div>
              </div>

              {/* Stat chips below house */}
              <div className="grid grid-cols-3 gap-3 w-full max-w-[290px] mt-6">
                {[
                  { v: '₹0',   l: 'Monthly Bill', tc: 'text-moss'  },
                  { v: '60%',  l: 'Gov. Subsidy',  tc: 'text-solar' },
                  { v: '25yr', l: 'Warranty',       tc: 'text-fire'  },
                ].map(({ v, l, tc }) => (
                  <div
                    key={l}
                    className="bg-white rounded-xl py-3 px-2 text-center border border-black/[0.06] shadow-sm"
                  >
                    <p className={`font-display font-black text-lg leading-none ${tc}`}>{v}</p>
                    <p className="text-pebble text-[10px] font-body mt-1">{l}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ══ Bottom metrics strip ══ */}
      <div className="relative z-10 bg-white/80 backdrop-blur-md border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-black/[0.06]">
            {[
              { v: '500+', l: 'Installations Completed', sub: 'across Uttar Pradesh'    },
              { v: '5.0★', l: 'Google Rating',           sub: '10 verified reviews'     },
              { v: '₹78K', l: 'Max Govt. Subsidy',       sub: 'PM Surya Ghar Yojana'    },
              { v: 'Free', l: 'Site Survey',             sub: 'no commitment required'  },
            ].map(({ v, l, sub }) => (
              <div key={l} className="py-5 px-4 lg:px-7 text-center group cursor-default">
                <p className="font-display font-black text-xl lg:text-2xl text-solar leading-none mb-0.5 group-hover:scale-105 transition-transform duration-300">
                  {v}
                </p>
                <p className="text-ink text-xs font-body font-semibold">{l}</p>
                <p className="text-pebble text-[10px] font-body mt-0.5 hidden sm:block">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}