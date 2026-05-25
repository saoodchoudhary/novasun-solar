import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import Link from 'next/link'
import { CheckCircle2, ExternalLink, ArrowRight, Landmark, CreditCard, TrendingDown, FileText } from 'lucide-react'

const features = [
  'Covers 1 crore households across India',
  '300 free electricity units every month',
  'Central government subsidy up to ₹78,000',
  'UP state subsidy of ₹15,000 to ₹30,000 additional',
  'Net metering — sell surplus power to the grid',
  'Easy online application at pmsuryagarh.gov.in',
  'Solar loans at 7% interest rate — no collateral',
  'Flexible EMI options for remaining cost',
]

const subsidyData = [
  {kw:1, cost:75000,  central:30000, state:15000, final:30000 },
  {kw:2, cost:140000, central:60000, state:30000, final:50000 },
  {kw:3, cost:195000, central:78000, state:30000, final:87000 },
  {kw:4, cost:240000, central:78000, state:30000, final:132000},
  {kw:5, cost:300000, central:78000, state:30000, final:192000},
  {kw:6, cost:360000, central:78000, state:30000, final:252000},
  {kw:7, cost:420000, central:78000, state:30000, final:312000},
  {kw:8, cost:464000, central:78000, state:30000, final:356000},
  {kw:9, cost:522000, central:78000, state:30000, final:414000},
  {kw:10,cost:580000, central:78000, state:30000, final:472000},
]
const fmt = n => '₹' + (n >= 100000 ? (n/100000).toFixed(n%100000===0?0:1)+'L' : (n/1000).toFixed(0)+'K')

const schemes = [
  { icon:Landmark,    title:'PM Surya Ghar Central Subsidy', desc:'60% for systems up to 2kW, 40% for 2–3kW. Amount credited directly to your bank account.', tc:'text-solar', bg:'bg-solar-pale', border:'border-solar/18' },
  { icon:CreditCard,  title:'Solar Loan at 7% Interest',     desc:'No collateral needed. Loans up to ₹2 lakh from government-approved nationalized banks.', tc:'text-moss',  bg:'bg-moss-pale',  border:'border-moss/18'  },
  { icon:TrendingDown,title:'UP State Subsidy',              desc:'Additional ₹15,000–₹30,000 from the Uttar Pradesh government on top of the central subsidy.', tc:'text-fire', bg:'bg-fire-pale', border:'border-fire/18' },
]

const steps = [
  { n:'1', t:'Register Online',  d:'Visit pmsuryagarh.gov.in, create an account, and submit your application with required documents.' },
  { n:'2', t:'DISCom Approval',  d:'Your local electricity distribution company reviews and approves the application.' },
  { n:'3', t:'Installation',     d:'Installation is done by a registered vendor like Novasun Solar.' },
  { n:'4', t:'Net Meter Setup',  d:'Your DISCom installs a net meter that tracks electricity consumed and exported.' },
  { n:'5', t:'Subsidy Credited', d:'Post-inspection, the subsidy is directly credited to your registered bank account.' },
]

export const metadata = { title:'PM Surya Ghar Subsidy', description:'Complete guide to PM Surya Ghar Muft Bijli Yojana — subsidy table, loan info, and how to apply.' }

export default function SubsidyPage() {
  return (
    <>
      <Navbar />
      <PageHero
        badge="Financial Assistance"
        title="60% Subsidy Straight"
        highlight="From The Government"
        description="PM Surya Ghar Muft Bijli Yojana — India's flagship solar scheme. Novasun Solar manages your entire application process, completely free of charge."
        breadcrumbs={['Home','Subsidy']}
      />

      {/* Overview */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">Key Benefits</p>
              <h2 className="font-display font-black text-4xl text-ink mb-6">PM Surya Ghar <span className="solar-text">Yojana</span></h2>
              <p className="text-graphite font-body leading-relaxed mb-8">
                The Government of India's flagship residential solar scheme enables you to generate free electricity from your rooftop and sell surplus power back to the grid through net metering.
              </p>
              <ul className="space-y-3 mb-8">
                {features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-graphite font-body">
                    <CheckCircle2 className="w-4 h-4 text-solar mt-0.5 flex-shrink-0" strokeWidth={2} /> {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a href="https://pmsuryagarh.gov.in" target="_blank" rel="noopener noreferrer"
                  className="btn-solar inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm">
                  Apply on Official Website <ExternalLink className="w-4 h-4" />
                </a>
                <Link href="/contact" className="btn-outline inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm">
                  Need Help Applying? <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              {schemes.map(({ icon:Icon, title, desc, tc, bg, border }) => (
                <div key={title} className="card rounded-2xl p-5 flex gap-4">
                  <div className={`${bg} border ${border} w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${tc}`} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className={`font-display font-bold text-sm ${tc} mb-1`}>{title}</h3>
                    <p className="text-graphite text-sm font-body">{desc}</p>
                  </div>
                </div>
              ))}
              <div className="card rounded-2xl p-6 text-center bg-solar-pale border-solar/20 shadow-md">
                <div className="font-display font-black text-5xl text-solar mb-1">₹78K</div>
                <div className="text-graphite text-sm font-body">Maximum Central Government Subsidy</div>
                <div className="text-pebble text-xs font-body mt-1">+ ₹30,000 UP State Subsidy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Table */}
      <section className="py-24 bg-sand">
        <div className="sec-divider mb-24" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">Complete Breakdown</p>
              <h2 className="font-display font-black text-4xl text-ink">System-wise <span className="solar-text">Subsidy Table</span></h2>
            </div>
            <a href="/brochure.pdf" download
              className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm">
              <FileText className="w-4 h-4" /> Download Brochure
            </a>
          </div>
          <div className="card-flat rounded-3xl overflow-hidden shadow-lg border border-black/6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body solar-table">
                <thead>
                  <tr className="bg-solar-pale/60 border-b border-solar/12">
                    {['Capacity','System Cost','Central Subsidy','State Subsidy (UP)','Your Final Cost','Total Saving'].map(h => (
                      <th key={h} className="px-5 py-4 text-left text-graphite text-xs font-semibold uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {subsidyData.map((row, i) => {
                    const totalSub = row.central + row.state
                    const pct = Math.round(totalSub / row.cost * 100)
                    return (
                      <tr key={row.kw} className={`border-b border-black/4 ${i % 2 === 0 ? 'bg-white' : 'bg-cream/40'}`}>
                        <td className="px-5 py-4"><span className="font-display font-black text-ink">{row.kw} kW</span></td>
                        <td className="px-5 py-4 text-pebble">{fmt(row.cost)}</td>
                        <td className="px-5 py-4 text-solar font-semibold">{fmt(row.central)}</td>
                        <td className="px-5 py-4 text-moss font-semibold">{fmt(row.state)}</td>
                        <td className="px-5 py-4 text-ink font-bold">{fmt(row.final)}</td>
                        <td className="px-5 py-4">
                          <span className="text-green-700 text-xs bg-green-50 border border-green-200 px-2.5 py-1 rounded-full font-semibold">
                            -{pct}% ({fmt(totalSub)})
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 bg-solar-pale/30 border-t border-solar/10">
              <p className="text-pebble text-xs font-body">* Prices are approximate and may vary based on panel brand and installation complexity. Contact us for an exact quote.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-24 bg-cream">
        <div className="sec-divider mb-24" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">Step-by-Step Guide</p>
            <h2 className="font-display font-black text-4xl text-ink">How to <span className="solar-text">Claim Your Subsidy</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map(({ n, t, d }) => (
              <div key={n} className="card rounded-2xl p-5 text-center">
                <div className="w-10 h-10 bg-solar-pale border border-solar/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-display font-black text-solar text-sm">{n}</span>
                </div>
                <h3 className="font-display font-bold text-ink text-sm mb-2">{t}</h3>
                <p className="text-pebble text-xs font-body leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-pebble font-body text-sm mb-5">Novasun Solar assists you through every step — completely free of charge.</p>
            <Link href="/contact" className="btn-solar inline-flex items-center gap-2 px-8 py-4 rounded-full">
              Get Free Assistance <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}