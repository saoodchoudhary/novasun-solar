'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { Send, CheckCircle, AlertCircle, Loader2, Phone, Mail, MapPin, Globe, Download } from 'lucide-react'

const init = { name:'', phone:'', email:'', address:'', capacity:'', propertyType:'', message:'' }
const caps  = ['1 kW','2 kW','3 kW','4 kW','5 kW','6 kW','7 kW','8 kW','9 kW','10 kW','10 kW+']
const types = ['Residential (Home)','Commercial (Business)','Industrial (Factory)','Other']

const contactInfo = [
  { icon:Phone, label:'Primary Phone',   val:'+91 88660 55333',       href:'tel:+918866055333'                 },
  { icon:Phone, label:'Secondary Phone', val:'+91 83184 93980',       href:'tel:+918318493980'                 },
  { icon:Mail,  label:'Business Email',  val:'info@novasunsolar.com', href:'mailto:info@novasunsolar.com'      },
  { icon:Globe, label:'Website',         val:'novasunsolar.com',      href:'https://novasunsolar.com', ext:true },
  { icon:MapPin,label:'Office Address',  val:'Plot No. 4, Ganapati Vihar, Khargapur, Gomti Nagar Ext., Lucknow – 226010',
    href:'https://maps.google.com/?q=Novasun+Solar+Lucknow', ext:true },
]

// export const metadata = { title:'Contact Us', description:'Get a free solar quote and site survey. Contact Novasun Solar Lucknow.' }

export default function ContactPage() {
  const [form, setForm]     = useState(init)
  const [status, setStatus] = useState('idle')

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const onSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@novasunsolar.com', {
        method: 'POST',
        headers: { 'Content-Type':'application/json', Accept:'application/json' },
        body: JSON.stringify({
          _subject:      `🌞 New Solar Quote Request — ${form.name}`,
          Name:          form.name,
          Phone:         form.phone,
          Email:         form.email || 'Not provided',
          Address:       form.address,
          'System Size': form.capacity,
          'Property':    form.propertyType,
          Message:       form.message || 'No additional message',
        }),
      })
      const data = await res.json()
      if (data.success === 'true' || data.success === true) {
        setStatus('success')
        setForm(init)
      } else { setStatus('error') }
    } catch { setStatus('error') }
  }

  const inp = `w-full bg-white border border-black/8 focus:border-solar focus:ring-2 focus:ring-solar/12
               rounded-xl px-4 py-3.5 text-ink placeholder-pebble text-sm outline-none
               transition-all duration-200 font-body shadow-sm`
  const lbl = `block text-graphite text-xs font-body font-semibold mb-2 tracking-wide uppercase`

  return (
    <>
      <Navbar />
      <PageHero
        badge="Get Free Quote"
        title="Free Quote &"
        highlight="Site Survey"
        description="Fill in the form and our team will contact you within 24 hours. Free site visit, detailed solar report, and subsidized pricing — guaranteed."
        breadcrumbs={['Home','Contact']}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 items-start">

            {/* ─── Left: Info ─── */}
            <div className="lg:col-span-2 space-y-5">
              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { v:'24hr', l:'Response Time', c:'text-solar' },
                  { v:'Free', l:'Site Survey',   c:'text-moss'  },
                  { v:'₹0',   l:'Consultation',  c:'text-fire'  },
                  { v:'5.0★', l:'Google Rating', c:'text-solar' },
                ].map(({ v, l, c }) => (
                  <div key={l} className="card rounded-xl p-4 text-center">
                    <div className={`font-display font-black text-2xl ${c} mb-0.5`}>{v}</div>
                    <div className="text-pebble text-xs font-body">{l}</div>
                  </div>
                ))}
              </div>

              {/* Contact details */}
              <div className="card rounded-2xl p-6 space-y-5">
                <h3 className="font-display font-bold text-ink text-base">Contact Information</h3>
                {contactInfo.map(({ icon:Icon, label, val, href, ext }) => (
                  <a key={href} href={href}
                    target={ext?'_blank':undefined} rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-9 h-9 bg-solar-pale border border-solar/18 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-solar/15 transition-colors">
                      <Icon className="w-4 h-4 text-solar" strokeWidth={1.8} />
                    </div>
                    <div>
                      <div className="text-pebble text-xs font-body mb-0.5">{label}</div>
                      <div className="text-graphite text-sm font-body group-hover:text-solar transition-colors leading-snug">{val}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Brochure */}
              <a href="/brochure.pdf" download
                className="btn-outline flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm w-full">
                <Download className="w-4 h-4" /> Download Company Brochure
              </a>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-black/6 h-48 shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558!2d81.03!3d26.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGanapati+Vihar+Gomti+Nagar+Lucknow!5e0!3m2!1sen!2sin!4v1"
                  width="100%" height="100%" style={{border:0}}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* ─── Right: Form ─── */}
            <div className="lg:col-span-3">
              <div className="card rounded-3xl p-7 lg:p-9 shadow-xl">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-20 h-20 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-display font-black text-2xl text-ink mb-3">Quote Request Sent!</h3>
                    <p className="text-graphite font-body max-w-sm">
                      Our team will contact you within{' '}
                      <span className="text-solar font-semibold">24 hours</span>.
                      Thank you for choosing Novasun Solar!
                    </p>
                    <button onClick={() => setStatus('idle')}
                      className="mt-8 text-solar text-sm underline underline-offset-4 font-body hover:text-fire transition-colors">
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5">
                    <div className="mb-7">
                      <h2 className="font-display font-black text-2xl text-ink mb-1">
                        Free Solar <span className="solar-text">Quote Request</span>
                      </h2>
                      <p className="text-pebble text-sm font-body">Fields marked * are required.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={lbl}>Full Name *</label>
                        <input name="name" value={form.name} onChange={onChange} required
                          placeholder="Ramesh Kumar" className={inp} />
                      </div>
                      <div>
                        <label className={lbl}>Phone Number *</label>
                        <input name="phone" value={form.phone} onChange={onChange} required
                          type="tel" placeholder="+91 98765 43210" className={inp} />
                      </div>
                    </div>

                    <div>
                      <label className={lbl}>Email Address (Optional)</label>
                      <input name="email" value={form.email} onChange={onChange}
                        type="email" placeholder="your@email.com" className={inp} />
                    </div>

                    <div>
                      <label className={lbl}>Address / City *</label>
                      <input name="address" value={form.address} onChange={onChange} required
                        placeholder="Gomti Nagar, Lucknow, Uttar Pradesh" className={inp} />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={lbl}>System Capacity *</label>
                        <select name="capacity" value={form.capacity} onChange={onChange} required
                          className={`${inp} cursor-pointer`}>
                          <option value="" disabled>Select capacity...</option>
                          {caps.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className={lbl}>Property Type *</label>
                        <select name="propertyType" value={form.propertyType} onChange={onChange} required
                          className={`${inp} cursor-pointer`}>
                          <option value="" disabled>Select type...</option>
                          {types.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={lbl}>Additional Message</label>
                      <textarea name="message" value={form.message} onChange={onChange}
                        rows={3} placeholder="Any specific requirements or questions..."
                        className={`${inp} resize-none`} />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-700 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3 font-body">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        Something went wrong. Please try again or call us at +91 88660 55333.
                      </div>
                    )}

                    <button type="submit" disabled={status === 'loading'}
                      className="btn-solar w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base disabled:opacity-50 disabled:cursor-not-allowed">
                      {status === 'loading' ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                      ) : (
                        <><Send className="w-4 h-4" /> Submit Free Quote Request</>
                      )}
                    </button>

                    <p className="text-pebble text-xs text-center font-body">
                      You will receive a callback within 24 hours. No charges. No spam.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick FAQ */}
      <section className="py-16 bg-sand border-t border-black/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-5 text-center">
            {[
              { q:'How fast will you respond?',  a:'We guarantee a callback within 24 hours of form submission.'         },
              { q:'Is the site survey free?',    a:'Yes — completely free, with no hidden charges or obligations.'       },
              { q:'Can I get a solar loan?',     a:'Yes, at 7% interest via government-approved banks. We assist you.'  },
            ].map(({ q, a }) => (
              <div key={q} className="card rounded-2xl p-6">
                <h4 className="font-display font-bold text-ink text-sm mb-2">{q}</h4>
                <p className="text-pebble text-sm font-body">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}