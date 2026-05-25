import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import Link from 'next/link'
import { CheckCircle2, Shield, Zap, Users, Landmark, ArrowRight, Star, Award } from 'lucide-react'

const values = [
  { icon:Shield,   title:'Transparency',        desc:'No hidden charges — ever. Everything from the quote to installation is fully transparent.' },
  { icon:Zap,      title:'Quality First',        desc:'We use only Tier-1 solar panels with a 25-year performance guarantee backed by the manufacturer.' },
  { icon:Users,    title:'Customer Centric',     desc:'Our 5.0-star Google rating reflects our unwavering commitment to customer satisfaction.' },
  { icon:Landmark, title:'Government Certified', desc:'Officially registered under PM Surya Ghar Yojana. We handle your subsidy paperwork for free.' },
]

const milestones = [
  { year:'2015', title:'Company Founded',       desc:'Soil and Brick Infraventures Pvt Ltd launched its solar division in Lucknow.' },
  { year:'2018', title:'100 Installations',     desc:'Successfully installed the first 100 residential solar systems across Lucknow.' },
  { year:'2021', title:'Commercial Expansion',  desc:'Launched commercial and industrial solar services, expanding beyond Lucknow.' },
  { year:'2024', title:'PM Surya Ghar Partner', desc:'Officially registered as a vendor under the Government of India\'s PM Surya Ghar Yojana.' },
  { year:'2025', title:'500+ Installations',    desc:'Crossed 500 successful solar installations — Lucknow\'s most trusted solar company.' },
]

const certs = [
  'PM Surya Ghar Yojana Registered Vendor',
  'CIN: U70101GJ2015PTC083121',
  'GST Registered Company',
  'MNRE Approved Solar Installer',
  'ISO Certified Quality Standards',
]

export const metadata = { title:'About Us', description:'Learn about Novasun Solar — our story, values, and certifications.' }

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <PageHero
        badge="About Novasun Solar"
        title="Lucknow's Most"
        highlight="Trusted Solar Brand"
        description="Novasun Solar has been delivering premium solar installation services across Lucknow for nearly a decade. Quality, transparency, and customer satisfaction are our core principles."
        breadcrumbs={['Home','About']}
      />

      {/* Story */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-pebble text-xs font-body uppercase tracking-widest mb-5">Our Story</p>
              <h2 className="font-display font-black text-4xl text-ink mb-6 leading-tight">
                On a Mission to Eliminate<br /><span className="solar-text">Electricity Bills</span>
              </h2>
              <div className="space-y-4 text-graphite font-body text-base leading-relaxed">
                <p>Novasun Solar is the solar division of Soil and Brick Infraventures Pvt Ltd — registered in Gujarat in 2015 and rooted in Lucknow.</p>
                <p>Our mission is simple: give every home and business access to affordable, high-quality solar energy — and free them from electricity bills permanently.</p>
                <p>Today, Novasun has completed <span className="text-ink font-semibold">500+ successful installations</span>, each a testament to our team's dedication and commitment to quality.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v:'500+', l:'Total Installations', c:'text-solar' },
                { v:'5.0★', l:'Google Rating',       c:'text-solar' },
                { v:'10+',  l:'Years Experience',    c:'text-fire'  },
                { v:'₹78K', l:'Max Subsidy',         c:'text-moss'  },
              ].map(({ v, l, c }) => (
                <div key={l} className="card rounded-2xl p-6 text-center">
                  <div className={`font-display font-black text-3xl ${c} mb-1`}>{v}</div>
                  <div className="text-pebble text-xs font-body">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-sand">
        <div className="sec-divider mb-20" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">Why Choose Us</p>
            <h2 className="font-display font-black text-4xl text-ink">Our <span className="solar-text">Core Values</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-solar-pale border border-solar/18 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-solar" strokeWidth={1.8} />
                </div>
                <h3 className="font-display font-bold text-ink text-base mb-2">{title}</h3>
                <p className="text-pebble text-sm font-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-cream">
        <div className="sec-divider mb-24" />
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">Our Journey</p>
            <h2 className="font-display font-black text-4xl text-ink">Key <span className="solar-text">Milestones</span></h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-solar/30 via-solar/12 to-transparent" />
            <div className="space-y-8 pl-12 lg:pl-0">
              {milestones.map(({ year, title, desc }, i) => (
                <div key={year} className={`lg:flex lg:gap-12 items-start ${i % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                  <div className={`flex-1 card rounded-2xl p-6 mb-4 lg:mb-0 ${i % 2 !== 0 ? 'lg:text-right' : ''}`}>
                    <span className="text-solar text-xs font-display font-bold">{year}</span>
                    <h3 className="font-display font-bold text-ink text-lg mt-1 mb-2">{title}</h3>
                    <p className="text-pebble text-sm font-body">{desc}</p>
                  </div>
                  <div className="hidden lg:flex w-4 h-4 rounded-full bg-solar border-4 border-cream flex-shrink-0 mt-6 relative z-10" />
                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-sand">
        <div className="sec-divider mb-20" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">Certifications</p>
              <h2 className="font-display font-black text-4xl text-ink mb-6">100% Legal &amp; <span className="solar-text">Certified</span></h2>
              <p className="text-graphite font-body mb-8">Novasun Solar is a government-approved, legally registered, and certified solar installer. You are in safe and experienced hands.</p>
              <ul className="space-y-3">
                {certs.map(c => (
                  <li key={c} className="flex items-center gap-3 text-graphite text-sm font-body">
                    <CheckCircle2 className="w-4 h-4 text-solar flex-shrink-0" strokeWidth={2} /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card rounded-3xl p-10 text-center shadow-xl">
              <div className="w-20 h-20 bg-solar-pale border border-solar/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-solar" strokeWidth={1.5} />
              </div>
              <h3 className="font-display font-black text-2xl text-ink mb-3">Trusted Since 2015</h3>
              <p className="text-pebble text-sm font-body mb-6">A unit of Soil and Brick Infraventures Pvt Ltd</p>
              <div className="flex justify-center gap-0.5 mb-2">
                {[...Array(5)].map((_,i) => <Star key={i} className="w-5 h-5 text-solar-bright" fill="currentColor" />)}
              </div>
              <p className="text-pebble text-xs font-body">5.0 / 5.0 — 10 Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream text-center">
        <div className="sec-divider mb-20" />
        <h2 className="font-display font-black text-4xl text-ink mb-4">Get In <span className="solar-text">Touch</span></h2>
        <p className="text-graphite font-body mb-8">Book a free consultation and site survey today.</p>
        <Link href="/contact" className="btn-solar inline-flex items-center gap-2 px-8 py-4 rounded-full">
          Contact Us <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
      <Footer />
    </>
  )
}