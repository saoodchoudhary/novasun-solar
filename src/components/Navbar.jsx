'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Zap, Menu, X, Phone, Download, ArrowRight, Clock } from 'lucide-react'

const links = [
  { href:'/',         label:'Home',     n:'01' },
  { href:'/about',    label:'About',    n:'02' },
  { href:'/services', label:'Services', n:'03' },
  { href:'/subsidy',  label:'Subsidy',  n:'04' },
  { href:'/gallery',  label:'Gallery',  n:'05' },
  { href:'/contact',  label:'Contact',  n:'06' },
]

export default function Navbar() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted]   = useState(false)
  const pathname                = usePathname()

  /* scroll listener */
  useEffect(() => {
    setMounted(true)
    const h = () => setScrolled(window.scrollY > 32)
    h()
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  /* close on route change */
  useEffect(() => { setOpen(false) }, [pathname])

  /* lock body scroll */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* ══════════════════════════════════════
          Top accent gradient bar
      ══════════════════════════════════════ */}
      <div
        className="fixed top-0 inset-x-0 h-[3px] z-50"
        style={{ background:'linear-gradient(90deg,#F59E0B 0%,#EA580C 50%,#F59E0B 100%)' }}
      />

      {/* ══════════════════════════════════════
          Main Navbar
      ══════════════════════════════════════ */}
      <nav
        className={`fixed top-[3px] inset-x-0 z-30 transition-all duration-500 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-2xl shadow-[0_1px_0_rgba(0,0,0,0.06),0_6px_28px_rgba(0,0,0,0.08)]'
            : 'bg-cream/70 backdrop-blur-lg'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">

            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              {/* Icon */}
              <div
                className="relative w-9 h-9 rounded-xl flex items-center justify-center shadow-md flex-shrink-0 transition-all duration-300 group-hover:scale-[1.06] group-hover:shadow-lg"
                style={{ background:'linear-gradient(135deg,#F59E0B,#EA580C)' }}
              >
                {/* Subtle inner highlight */}
                <div
                  className="absolute top-1 left-1.5 w-3 h-2 rounded-full opacity-30"
                  style={{ background:'rgba(255,255,255,0.7)', filter:'blur(3px)' }}
                />
                <Zap className="w-4.5 h-4.5 text-white relative z-10" fill="currentColor" />
              </div>

              {/* Brand name */}
              <div className="leading-none">
                <div className="font-display font-black text-[1.15rem] tracking-tight leading-none">
                  <span className="text-ink">nova</span>
                  <span className="solar-text">sun</span>
                </div>
                <div
                  className="text-[9px] font-body tracking-[0.22em] uppercase mt-0.5"
                  style={{ color:'rgba(28,25,23,0.30)' }}
                >
                  Solar · Lucknow
                </div>
              </div>
            </Link>

            {/* ── Desktop Nav — pill container ── */}
            <div
              className="hidden lg:flex items-center gap-0.5 p-1 rounded-full"
              style={{
                background:'rgba(0,0,0,0.042)',
                border:'1px solid rgba(0,0,0,0.055)',
              }}
            >
              {links.map(({ href, label }) => {
                const active = mounted && pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`relative px-4 py-[7px] rounded-full text-[13px] font-body font-medium transition-all duration-300 ${
                      active ? 'text-white' : 'text-graphite hover:text-ink'
                    }`}
                    style={active ? {
                      background:'linear-gradient(135deg,#D97706,#EA580C)',
                      boxShadow:'0 2px 10px rgba(217,119,6,0.38)',
                    } : {}}
                  >
                    {label}
                  </Link>
                )
              })}
            </div>

            {/* ── Desktop Actions ── */}
            <div className="hidden lg:flex items-center gap-2 flex-shrink-0">

              {/* Phone pill */}
              <a
                href="tel:+918866055333"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-body font-medium transition-all duration-200 hover:border-solar/40 hover:text-solar group"
                style={{
                  border:'1px solid rgba(0,0,0,0.09)',
                  background:'rgba(255,255,255,0.55)',
                  color:'rgba(68,64,60,0.72)',
                }}
              >
                <Phone
                  className="w-3.5 h-3.5 text-solar group-hover:text-solar transition-colors"
                  strokeWidth={2}
                />
                +91 88660 55333
              </a>

              {/* Brochure link */}
              <a
                href="/brochure.pdf"
                download
                className="flex items-center gap-1 px-3 py-2 rounded-full text-[12px] font-body transition-colors duration-200 text-pebble hover:text-solar"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={2} />
                Brochure
              </a>

              {/* Quote CTA */}
              <Link
                href="/contact"
                className="btn-solar flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[12px]"
                style={{ boxShadow:'0 4px 16px rgba(217,119,6,0.32)' }}
              >
                Free Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-250"
              style={{
                background: open ? 'rgba(217,119,6,0.10)' : 'rgba(0,0,0,0.05)',
                border:`1px solid ${open ? 'rgba(217,119,6,0.25)' : 'rgba(0,0,0,0.08)'}`,
                color: open ? '#D97706' : '#44403C',
              }}
            >
              <span
                className="block transition-all duration-300"
                style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}
              >
                {open ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
              </span>
            </button>

          </div>
        </div>
      </nav>

      {/* ══════════════════════════════════════
          Mobile Full-Screen Menu
      ══════════════════════════════════════ */}

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-all duration-400 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background:'rgba(28,25,23,0.60)', backdropFilter:'blur(6px)' }}
        onClick={() => setOpen(false)}
      />

      {/* Slide panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-30 lg:hidden w-[22rem] flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ background:'#0F0C09' }}
      >

        {/* Left gold accent */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[3px]"
          style={{ background:'linear-gradient(to bottom,#F59E0B,#EA580C,rgba(234,88,12,0))' }}
        />

        {/* Panel Header */}
        <div
          className="flex items-center justify-between px-6 py-5 flex-shrink-0"
          style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }}
        >
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background:'linear-gradient(135deg,#F59E0B,#EA580C)' }}
            >
              <Zap className="w-4 h-4 text-white" fill="currentColor" />
            </div>
            <span className="font-display font-black text-lg text-white leading-none">
              nova<span className="solar-text">sun</span>
            </span>
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200"
            style={{ background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.45)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <p
            className="text-[10px] font-body uppercase tracking-[0.22em] px-4 mb-4"
            style={{ color:'rgba(255,255,255,0.22)' }}
          >
            Navigation
          </p>

          <div className="space-y-1">
            {links.map(({ href, label, n }) => {
              const active = mounted && pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl group transition-all duration-200"
                  style={{
                    background: active
                      ? 'rgba(245,158,11,0.09)'
                      : 'transparent',
                    borderLeft: active
                      ? '2px solid #F59E0B'
                      : '2px solid transparent',
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="text-[10px] font-body font-bold tracking-wider w-5 flex-shrink-0"
                      style={{ color: active ? '#F59E0B' : 'rgba(255,255,255,0.18)' }}
                    >
                      {n}
                    </span>
                    <span
                      className="font-display font-bold text-base transition-colors duration-200"
                      style={{ color: active ? '#F59E0B' : 'rgba(255,255,255,0.62)' }}
                    >
                      {label}
                    </span>
                  </div>

                  <ArrowRight
                    className="w-4 h-4 transition-all duration-200 group-hover:translate-x-1"
                    style={{ color: active ? '#F59E0B' : 'rgba(255,255,255,0.18)' }}
                  />
                </Link>
              )
            })}
          </div>

          {/* Working hours chip */}
          <div
            className="flex items-center gap-2.5 mt-8 px-4 py-3 rounded-xl mx-0"
            style={{
              background:'rgba(255,255,255,0.04)',
              border:'1px solid rgba(255,255,255,0.07)',
            }}
          >
            <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color:'rgba(245,158,11,0.60)' }} strokeWidth={2} />
            <div>
              <p className="text-[10px] font-body uppercase tracking-widest" style={{ color:'rgba(255,255,255,0.25)' }}>
                Working Hours
              </p>
              <p className="text-xs font-body mt-0.5" style={{ color:'rgba(255,255,255,0.52)' }}>
                Mon – Sat &nbsp;·&nbsp; 9:30 AM – 6:30 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom actions */}
        <div
          className="px-5 py-5 space-y-2.5 flex-shrink-0"
          style={{ borderTop:'1px solid rgba(255,255,255,0.06)' }}
        >
          {/* Phone */}
          <a
            href="tel:+918866055333"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body transition-all duration-200"
            style={{
              background:'rgba(255,255,255,0.05)',
              border:'1px solid rgba(255,255,255,0.08)',
              color:'rgba(255,255,255,0.55)',
            }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background:'rgba(245,158,11,0.12)' }}
            >
              <Phone className="w-3.5 h-3.5 text-solar" strokeWidth={2} />
            </div>
            +91 88660 55333
          </a>

          {/* Brochure */}
          <a
            href="/brochure.pdf"
            download
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body transition-all duration-200"
            style={{
              background:'rgba(255,255,255,0.04)',
              border:'1px solid rgba(255,255,255,0.07)',
              color:'rgba(255,255,255,0.42)',
            }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background:'rgba(255,255,255,0.06)' }}
            >
              <Download className="w-3.5 h-3.5" style={{ color:'rgba(255,255,255,0.45)' }} strokeWidth={2} />
            </div>
            Download Brochure
          </a>

          {/* Quote CTA */}
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl text-sm font-display font-bold text-white transition-all duration-300 active:scale-[0.98]"
            style={{
              background:'linear-gradient(135deg,#F59E0B,#EA580C)',
              boxShadow:'0 6px 22px rgba(217,119,6,0.40)',
            }}
          >
            Get Free Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  )
}