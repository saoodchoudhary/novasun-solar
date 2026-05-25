'use client'
import Link from 'next/link'
import {
  Zap, Phone, Mail, MapPin, Globe, ArrowUpRight,
   Clock, Shield, Award
} from 'lucide-react'

const pages = [
  { href:'/',         label:'Home'           },
  { href:'/about',    label:'About Us'       },
  { href:'/services', label:'Services'       },
  { href:'/subsidy',  label:'PM Surya Ghar'  },
  { href:'/gallery',  label:'Project Gallery'},
  { href:'/contact',  label:'Contact'        },
]

const services = [
  'Residential Solar',
  'Commercial Solar',
  'Industrial Solar',
  'Solar AMC',
  'Net Metering',
  'Battery Storage',
]

const contacts = [
  { icon:Phone, label:'+91 88660 55333',       href:'tel:+918866055333'                   },
  { icon:Phone, label:'+91 83184 93980',       href:'tel:+918318493980'                   },
  { icon:Mail,  label:'info@novasunsolar.com', href:'mailto:info@novasunsolar.com'         },
  { icon:Globe, label:'novasunsolar.com',      href:'https://novasunsolar.com', ext:true   },
]

// const socials = [
//   { Icon:Facebook,  href:'#', label:'Facebook'  },
//   { Icon:Instagram, href:'#', label:'Instagram' },
//   { Icon:Youtube,   href:'#', label:'YouTube'   },
// ]

const certs = [
  { Icon:Shield, text:'PM Surya Ghar Yojana', sub:'Registered Vendor'    },
  { Icon:Award,  text:'MNRE Approved',        sub:'Solar Installer'       },
  { Icon:Zap,    text:'GST Registered',       sub:'CIN: U70101GJ2015PTC083121' },
]

export default function Footer() {
  return (
    <footer className="bg-ink relative overflow-hidden">

      {/* ════ CTA Strip ════ */}
      <div className="relative border-b border-white/8 overflow-hidden">

        {/* Strip background */}
        <div
          className="absolute inset-0"
          style={{ background:'linear-gradient(135deg,rgba(245,158,11,0.06) 0%,rgba(234,88,12,0.03) 60%,transparent 100%)' }}
        />
        <div className="absolute inset-0 gridbg opacity-10" />

        {/* Decorative sun rings — right */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-72 h-72 pointer-events-none">
          <div className="absolute inset-0  rounded-full border border-solar/10 animate-spin-cw"  style={{animationDuration:'30s'}} />
          <div className="absolute inset-8  rounded-full border border-solar/7  animate-spin-ccw" style={{animationDuration:'22s'}} />
          <div className="absolute inset-16 rounded-full"
            style={{ background:'radial-gradient(circle,rgba(245,158,11,0.08),transparent)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-14">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            {/* Left */}
            <div>
              <p
                className="text-[10px] font-body uppercase tracking-[0.20em] mb-3"
                style={{ color:'rgba(255,255,255,0.28)' }}
              >
                Start Today
              </p>
              <h3
                className="font-display font-black text-white leading-tight"
                style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)' }}
              >
                Go Solar.{' '}
                <span className="solar-text">Save More.</span>
              </h3>
              <p
                className="text-sm font-body mt-2"
                style={{ color:'rgba(255,255,255,0.38)' }}
              >
                Free site survey · No commitment · 24-hour callback guaranteed
              </p>
            </div>

            {/* Right: Buttons */}
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <a
                href="/brochure.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-display font-semibold transition-all duration-300"
                style={{
                  border:'1.5px solid rgba(255,255,255,0.13)',
                  color:'rgba(255,255,255,0.58)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(245,158,11,0.45)'
                  e.currentTarget.style.color = '#F59E0B'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.13)'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.58)'
                }}
              >
                Download Brochure
              </a>
              <Link
                href="/contact"
                className="btn-solar inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm"
                style={{ boxShadow:'0 6px 20px rgba(217,119,6,0.28)' }}
              >
                Get Free Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ════ Main Grid ════ */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ── Brand ── */}
          <div>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
                style={{ background:'linear-gradient(135deg,#F59E0B,#EA580C)' }}
              >
                <Zap className="w-4.5 h-4.5 text-white" fill="currentColor" />
              </div>
              <div className="font-display font-black text-xl leading-none">
                <span className="text-white">nova</span>
                <span className="solar-text">sun</span>
                <span
                  className="text-xs font-body ml-1.5"
                  style={{ color:'rgba(255,255,255,0.25)' }}
                >
                  solar
                </span>
              </div>
            </Link>

            {/* Tagline */}
            <p
              className="text-sm font-body leading-relaxed mb-4"
              style={{ color:'rgba(255,255,255,0.38)' }}
            >
              Lucknow's most trusted solar installer. Premium quality,
              transparent pricing, lifetime support.
            </p>

            {/* Company info */}
            <div className="space-y-0.5 mb-6">
              <p className="text-xs font-body" style={{ color:'rgba(255,255,255,0.18)' }}>
                A unit of Soil and Brick Infraventures Pvt Ltd
              </p>
              <p className="text-xs font-body" style={{ color:'rgba(255,255,255,0.12)' }}>
                CIN: U70101GJ2015PTC083121
              </p>
            </div>

            {/* Working hours */}
            <div
              className="flex items-center gap-2 mb-5 px-3 py-2.5 rounded-xl"
              style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)' }}
            >
              <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color:'rgba(245,158,11,0.65)' }} strokeWidth={1.8} />
              <div>
                <p className="text-[10px] font-body uppercase tracking-wider" style={{ color:'rgba(255,255,255,0.28)' }}>
                  Working Hours
                </p>
                <p className="text-xs font-body font-medium" style={{ color:'rgba(255,255,255,0.55)' }}>
                  Mon – Sat: 9:30 AM – 6:30 PM
                </p>
              </div>
            </div>

            {/* Social icons */}
            {/* <div className="flex gap-2">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                  style={{
                    background:'rgba(255,255,255,0.05)',
                    border:'1px solid rgba(255,255,255,0.08)',
                    color:'rgba(255,255,255,0.30)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(245,158,11,0.12)'
                    e.currentTarget.style.borderColor = 'rgba(245,158,11,0.28)'
                    e.currentTarget.style.color = '#F59E0B'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.30)'
                  }}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ))}
            </div> */}
          </div>

          {/* ── Pages ── */}
          <div>
            <h4
              className="font-display font-bold text-[10px] uppercase tracking-[0.20em] mb-6"
              style={{ color:'rgba(255,255,255,0.22)' }}
            >
              Pages
            </h4>
            <ul className="space-y-3">
              {pages.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm font-body flex items-center gap-2 group transition-colors duration-200"
                    style={{ color:'rgba(255,255,255,0.38)' }}
                  >
                    <span
                      className="h-px transition-all duration-300"
                      style={{
                        width:'16px',
                        background:'rgba(255,255,255,0.10)',
                      }}
                    />
                    <span className="group-hover:text-solar-bright transition-colors duration-200">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services ── */}
          <div>
            <h4
              className="font-display font-bold text-[10px] uppercase tracking-[0.20em] mb-6"
              style={{ color:'rgba(255,255,255,0.22)' }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm font-body flex items-center gap-2 group transition-colors duration-200"
                    style={{ color:'rgba(255,255,255,0.38)' }}
                  >
                    <span
                      className="h-px"
                      style={{ width:'16px', background:'rgba(255,255,255,0.10)' }}
                    />
                    <span className="group-hover:text-solar-bright transition-colors duration-200">{s}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href="/brochure.pdf"
                  download
                  className="text-sm font-body flex items-center gap-1.5"
                  style={{ color:'#F59E0B' }}
                >
                  ↓ Download Brochure
                </a>
              </li>
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4
              className="font-display font-bold text-[10px] uppercase tracking-[0.20em] mb-6"
              style={{ color:'rgba(255,255,255,0.22)' }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              {contacts.map(({ icon:Icon, label, href, ext }) => (
                <li key={href}>
                  <a
                    href={href}
                    target={ext ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm font-body group transition-colors duration-200"
                    style={{ color:'rgba(255,255,255,0.38)' }}
                  >
                    <Icon
                      className="w-4 h-4 flex-shrink-0 transition-colors duration-200"
                      style={{ color:'rgba(245,158,11,0.55)' }}
                      strokeWidth={1.5}
                    />
                    <span className="group-hover:text-solar-bright transition-colors duration-200">
                      {label}
                    </span>
                    {ext && (
                      <ArrowUpRight
                        className="w-3 h-3 opacity-25 flex-shrink-0"
                      />
                    )}
                  </a>
                </li>
              ))}
              <li
                className="flex items-start gap-3 text-sm font-body"
                style={{ color:'rgba(255,255,255,0.30)' }}
              >
                <MapPin
                  className="w-4 h-4 flex-shrink-0 mt-0.5"
                  style={{ color:'rgba(245,158,11,0.55)' }}
                  strokeWidth={1.5}
                />
                <span className="leading-relaxed">
                  Plot No. 4, Ganapati Vihar, Khargapur,
                  Gomti Nagar Ext., Lucknow – 226010
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ════ Certifications bar ════ */}
      <div
        className="border-t border-b"
        style={{ borderColor:'rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4">
            {certs.map(({ Icon, text, sub }) => (
              <div
                key={text}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full"
                style={{
                  background:'rgba(255,255,255,0.04)',
                  border:'1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div
                  className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
                  style={{ background:'rgba(245,158,11,0.12)' }}
                >
                  <Icon className="w-3.5 h-3.5 text-solar" strokeWidth={1.8} />
                </div>
                <div>
                  <p
                    className="text-xs font-body font-semibold leading-none"
                    style={{ color:'rgba(255,255,255,0.60)' }}
                  >
                    {text}
                  </p>
                  <p
                    className="text-[10px] font-body mt-0.5"
                    style={{ color:'rgba(255,255,255,0.25)' }}
                  >
                    {sub}
                  </p>
                </div>
              </div>
            ))}

            {/* Google rating chip */}
            <div
              className="flex items-center gap-2.5 px-4 py-2 rounded-full"
              style={{
                background:'rgba(245,158,11,0.07)',
                border:'1px solid rgba(245,158,11,0.16)',
              }}
            >
              <span className="text-base leading-none">⭐</span>
              <div>
                <p className="text-xs font-body font-semibold leading-none text-solar-bright">5.0 Google Rating</p>
                <p className="text-[10px] font-body mt-0.5" style={{ color:'rgba(255,255,255,0.30)' }}>
                  10 verified reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ════ Bottom bar ════ */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p
          className="text-xs font-body"
          style={{ color:'rgba(255,255,255,0.18)' }}
        >
          © {new Date().getFullYear()} Novasun Solar. All rights reserved.
        </p>
        <p
          className="text-xs font-body"
          style={{ color:'rgba(255,255,255,0.12)' }}
        >
          Made with ☀️ in Lucknow, Uttar Pradesh
        </p>
      </div>

    </footer>
  )
}