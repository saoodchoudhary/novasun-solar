import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import Link from 'next/link'
import { Home, Building2, Factory, Wrench, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react'

const services = [
  {
    id:'residential', icon:Home, title:'Residential Solar', sub:'For Homes — 1kW to 10kW',
    capacity:'1kW – 10kW', roi:'4–5 Years', savings:'₹2,400+ / month',
    tc:'text-solar', bg:'bg-solar-pale', border:'border-solar/20',
    desc:'Transform your home\'s rooftop into a power plant. Under PM Surya Ghar Yojana, get up to 60% government subsidy and 300 free electricity units every month.',
    benefits:['Up to 60% government subsidy available','300 free electricity units per month','Net metering — sell surplus electricity','25-year panel performance warranty','Free site survey and system design','Complete installation and commissioning'],
  },
  {
    id:'commercial', icon:Building2, title:'Commercial Solar', sub:'For Businesses — 10kW to 500kW',
    capacity:'10kW – 500kW', roi:'3–4 Years', savings:'80% cost reduction',
    tc:'text-fire', bg:'bg-fire-pale', border:'border-fire/20',
    desc:'Custom solar solutions for offices, malls, hotels, and commercial properties. Slash your electricity costs by up to 80% and benefit from GST input tax credit.',
    benefits:['Free load analysis and savings estimate','Custom system design for your building','High-efficiency commercial grade panels','GST input tax credit available','Accelerated depreciation benefit','24/7 monitoring app included'],
  },
  {
    id:'industrial', icon:Factory, title:'Industrial Solar', sub:'For Factories — 500kW+',
    capacity:'500kW+', roi:'2–3 Years', savings:'Up to 90% energy savings',
    tc:'text-moss', bg:'bg-moss-pale', border:'border-moss/20',
    desc:'High-capacity solar power plants for manufacturing units and warehouses. Eliminate power outages permanently and achieve near-zero energy costs.',
    benefits:['Custom engineering and system design','Ground-mount or rooftop installation','Battery storage integration available','Power factor correction solutions','Grid-parallel connectivity','Long-term O&M contracts available'],
  },
  {
    id:'amc', icon:Wrench, title:'AMC & Maintenance', sub:'For Any Existing System',
    capacity:'Any Size', roi:'N/A', savings:'20–30% more yield',
    tc:'text-graphite', bg:'bg-sand', border:'border-black/10',
    desc:'Keep your solar system performing at its peak with our annual maintenance contract. Regular cleaning, inspections, and emergency support — all covered.',
    benefits:['Quarterly system inspection','Professional panel cleaning service','Inverter health check and firmware update','Wiring and mounting structural check','Performance optimization report','24/7 emergency support hotline'],
  },
]

const process = [
  { n:'01', t:'Free Consultation', d:'Call us or submit a form. Our team will understand your requirements and suggest the right system.' },
  { n:'02', t:'Site Survey',       d:'Our expert engineers visit your property for a free roof assessment and shading analysis.' },
  { n:'03', t:'Custom Proposal',   d:'Receive a detailed proposal with system design, cost breakdown, and subsidy calculation.' },
  { n:'04', t:'Installation',      d:'Our certified team completes a clean, safe installation — typically within 1 to 3 days.' },
  { n:'05', t:'Subsidy Assistance',d:'We handle your PM Surya Ghar Yojana application end-to-end at no additional cost.' },
  { n:'06', t:'Lifetime Support',  d:'25-year warranty, AMC options, and dedicated customer support — we\'re always here.' },
]

const faqs = [
  { q:'How long does the installation take?', a:'Residential systems typically take 1–2 days. Commercial systems may take 3–7 days depending on system size and complexity.' },
  { q:'How do I apply for PM Surya Ghar Yojana?', a:'Novasun Solar handles the entire application process — from registration to final verification — completely free of charge.' },
  { q:'Can I get a solar loan?', a:'Yes. Government-approved banks offer solar loans at 7% interest rate with no collateral required for amounts up to ₹2 lakh. Our team will assist you.' },
  { q:'Does solar work during monsoon?', a:'Yes! Solar panels generate electricity even on cloudy days. Efficiency reduces slightly, but annual output is rarely impacted by more than 25%.' },
  { q:'Can I add a battery backup?', a:'Absolutely. We offer lithium battery storage solutions, especially recommended for areas with frequent power cuts.' },
]

export const metadata = { title:'Our Services', description:'Residential, commercial, and industrial solar installation in Lucknow. PM Surya Ghar Yojana registered.' }

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        badge="Our Services"
        title="A Solar Solution for"
        highlight="Every Need"
        description="From residential rooftops to large-scale industrial plants — Novasun Solar delivers end-to-end solar solutions with complete lifetime support."
        breadcrumbs={['Home','Services']}
      />

      {/* Services */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 space-y-5">
          {services.map(({ icon:Icon, title, sub, capacity, roi, savings, tc, bg, border, desc, benefits }) => (
            <div key={title} className="card rounded-3xl p-8 lg:p-10">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-4 mb-5">
                    <div className={`${bg} border ${border} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${tc}`} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h2 className={`font-display font-black text-2xl ${tc}`}>{title}</h2>
                      <p className="text-pebble text-sm font-body">{sub} · {capacity}</p>
                    </div>
                  </div>
                  <p className="text-graphite font-body text-base leading-relaxed mb-6">{desc}</p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {benefits.map(b => (
                      <div key={b} className="flex items-start gap-2 text-sm text-graphite font-body">
                        <CheckCircle2 className={`w-4 h-4 ${tc} mt-0.5 flex-shrink-0`} strokeWidth={2} /> {b}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className={`${bg} border ${border} rounded-2xl p-5`}>
                    <div className="text-pebble text-xs font-body uppercase tracking-widest mb-1">Payback Period</div>
                    <div className={`font-display font-black text-2xl ${tc}`}>{roi}</div>
                  </div>
                  <div className={`${bg} border ${border} rounded-2xl p-5`}>
                    <div className="text-pebble text-xs font-body uppercase tracking-widest mb-1">Monthly Savings</div>
                    <div className={`font-display font-black text-xl ${tc}`}>{savings}</div>
                  </div>
                  <Link href="/contact" className="btn-solar flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm mt-auto">
                    Get a Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-sand">
        <div className="sec-divider mb-24" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">How It Works</p>
            <h2 className="font-display font-black text-4xl text-ink">Our Installation <span className="solar-text">Process</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {process.map(({ n, t, d }) => (
              <div key={n} className="card rounded-2xl p-6">
                <div className="text-5xl font-display font-black text-solar/12 mb-3">{n}</div>
                <h3 className="font-display font-bold text-ink text-lg mb-2">{t}</h3>
                <p className="text-graphite text-sm font-body leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-cream">
        <div className="sec-divider mb-24" />
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">FAQ</p>
            <h2 className="font-display font-black text-4xl text-ink">Frequently Asked <span className="solar-text">Questions</span></h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details key={q} className="card rounded-2xl p-6 group">
                <summary className="flex items-center justify-between font-display font-semibold text-ink text-sm">
                  {q}
                  <ChevronDown className="w-4 h-4 text-pebble group-open:rotate-180 transition-transform flex-shrink-0 ml-3" />
                </summary>
                <p className="text-graphite text-sm font-body leading-relaxed mt-4 pt-4 border-t border-black/5">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-sand text-center">
        <h2 className="font-display font-black text-4xl text-ink mb-4">Ready to Go <span className="solar-text">Solar?</span></h2>
        <p className="text-graphite font-body mb-8">Book a free site survey — no strings attached.</p>
        <Link href="/contact" className="btn-solar inline-flex items-center gap-2 px-8 py-4 rounded-full">
          Get Free Quote <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
      <Footer />
    </>
  )
}