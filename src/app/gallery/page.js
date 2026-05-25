'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import Link from 'next/link'
import { ArrowRight, MapPin, Zap, CheckCircle2 } from 'lucide-react'

const projects = [
  { id:1, type:'residential', title:'5 kW Rooftop System',    location:'Gomti Nagar, Lucknow',  cap:'5 kW',   saving:'₹2,200/mo',  year:'2024', span:'lg:col-span-2', sky:'from-sky-200 to-blue-100' },
  { id:2, type:'residential', title:'3 kW Home Solar',        location:'Aliganj, Lucknow',       cap:'3 kW',   saving:'₹1,400/mo',  year:'2024', span:'lg:col-span-1', sky:'from-blue-200 to-sky-100' },
  { id:3, type:'commercial',  title:'50 kW Office Complex',   location:'Vibhuti Khand, Lucknow', cap:'50 kW',  saving:'₹18,000/mo', year:'2024', span:'lg:col-span-1', sky:'from-amber-100 to-orange-50' },
  { id:4, type:'commercial',  title:'25 kW Shopping Centre',  location:'Hazratganj, Lucknow',    cap:'25 kW',  saving:'₹9,000/mo',  year:'2023', span:'lg:col-span-2', sky:'from-orange-100 to-amber-50' },
  { id:5, type:'industrial',  title:'200 kW Factory Plant',   location:'Chinhat, Lucknow',       cap:'200 kW', saving:'₹72,000/mo', year:'2023', span:'lg:col-span-2', sky:'from-slate-200 to-gray-100' },
  { id:6, type:'residential', title:'7 kW Premium System',    location:'Indira Nagar, Lucknow',  cap:'7 kW',   saving:'₹3,100/mo',  year:'2024', span:'lg:col-span-1', sky:'from-sky-100 to-blue-50'  },
  { id:7, type:'industrial',  title:'500 kW Solar Power Plant',location:'Kanpur Road, Lucknow',  cap:'500 kW', saving:'₹1.8L/mo',   year:'2024', span:'lg:col-span-1', sky:'from-gray-200 to-slate-100' },
  { id:8, type:'commercial',  title:'30 kW Hospital Solar',   location:'Alambagh, Lucknow',      cap:'30 kW',  saving:'₹11,000/mo', year:'2023', span:'lg:col-span-2', sky:'from-teal-100 to-cyan-50'  },
  { id:9, type:'residential', title:'2 kW Starter System',    location:'Rajajipuram, Lucknow',   cap:'2 kW',   saving:'₹900/mo',    year:'2024', span:'lg:col-span-1', sky:'from-blue-100 to-sky-50'  },
]

const filters = ['all','residential','commercial','industrial']

function ProjectCard({ project }) {
  const { type, title, location, cap, saving, year, sky } = project

  const typeColor = {
    residential: 'bg-solar-pale text-amber-800 border-solar/20',
    commercial:  'bg-fire-pale text-red-800 border-fire/20',
    industrial:  'bg-moss-pale text-teal-800 border-moss/20',
  }[type]

  const panelRows = 3, panelCols = 6

  return (
    <div className="card rounded-2xl overflow-hidden group cursor-default">
      {/* CSS Solar Panel Illustration */}
      <div className={`aspect-[4/3] relative bg-gradient-to-b ${sky} overflow-hidden`}>
        {/* Sky */}
        <div className="absolute top-0 inset-x-0 h-2/5" />
        {/* Sun */}
        <div className="absolute top-4 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-300 to-amber-400 shadow-lg opacity-80" />
        {/* Clouds */}
        <div className="absolute top-5 left-8 w-14 h-5 rounded-full bg-white/60 blur-sm" />
        {/* Panel array */}
        <div className="absolute bottom-0 inset-x-0 px-4 pb-3 pt-2">
          <div className="rounded-t-lg overflow-hidden"
            style={{ display:'grid', gridTemplateColumns:`repeat(${panelCols},1fr)`, gap:'3px' }}>
            {[...Array(panelRows * panelCols)].map((_,i) => (
              <div key={i} className="panel-cell" style={{ aspectRatio:'3/2' }}>
                <div className="absolute inset-x-0 top-1/2 h-px bg-blue-500/20" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-blue-500/20" />
              </div>
            ))}
          </div>
        </div>
        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-display font-bold px-2.5 py-1 rounded-full border capitalize ${typeColor}`}>{type}</span>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-ink/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="text-center px-4">
            <Zap className="w-8 h-8 text-solar-bright mx-auto mb-2" fill="currentColor" />
            <div className="font-display font-black text-white text-xl">{cap}</div>
            <div className="text-solar-bright text-sm font-body">{saving} savings</div>
            <div className="text-white/50 text-xs font-body mt-1">Installed {year}</div>
          </div>
        </div>
      </div>
      {/* Card info */}
      <div className="p-4">
        <h3 className="font-display font-bold text-ink text-base mb-1">{title}</h3>
        <div className="flex items-center gap-1.5 text-pebble text-xs font-body">
          <MapPin className="w-3 h-3" /> {location}
        </div>
      </div>
    </div>
  )
}

export default function GalleryPage() {
  const [active, setActive] = useState('all')
  const shown = active === 'all' ? projects : projects.filter(p => p.type === active)

  return (
    <>
      <Navbar />
      <PageHero
        badge="Project Gallery"
        title="500+ Completed"
        highlight="Solar Installations"
        description="A showcase of residential, commercial, and industrial solar projects completed across Lucknow and surrounding areas."
        breadcrumbs={['Home','Gallery']}
      />

      <section className="py-24 bg-cream">
        {/* Filter tabs */}
        <div className="max-w-7xl mx-auto px-5 lg:px-8 mb-10">
          <div className="flex flex-wrap gap-2">
            {filters.map(f => (
              <button key={f} onClick={() => setActive(f)}
                className={`px-5 py-2.5 rounded-full text-sm font-display font-semibold capitalize transition-all duration-200 ${
                  active === f ? 'btn-solar' : 'btn-outline'
                }`}
              >
                {f === 'all' ? 'All Projects' : f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {shown.map(p => (
              <div key={p.id} className={p.span}>
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-pebble font-body text-sm mb-5">
            These are just a few of our 500+ completed projects.
          </p>
          <Link href="/contact" className="btn-solar inline-flex items-center gap-2 px-8 py-4 rounded-full">
            Start Your Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Why section */}
      <section className="py-20 bg-sand">
        <div className="sec-divider mb-20" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-black text-3xl text-ink">Why Customers <span className="solar-text">Choose Novasun</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { v:'500+', l:'Projects Completed',   d:'Across Lucknow and UP' },
              { v:'5.0★', l:'Google Rating',        d:'10 verified reviews'   },
              { v:'25yr', l:'Panel Warranty',       d:'Manufacturer backed'   },
              { v:'₹78K', l:'Max Subsidy',          d:'Government scheme'     },
            ].map(({ v, l, d }) => (
              <div key={l} className="card rounded-2xl p-6 text-center">
                <div className="font-display font-black text-3xl text-solar mb-1">{v}</div>
                <div className="text-ink font-display font-semibold text-sm mb-0.5">{l}</div>
                <div className="text-pebble text-xs font-body">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}