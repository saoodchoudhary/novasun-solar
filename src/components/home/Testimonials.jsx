import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name:'Dipanker Shipley', role:'Local Guide · 86 Reviews', time:'1 year ago',
    text:'Exceptional customer service — fully satisfied with my solar installation. The team was professional, on time, and the setup was done perfectly. Highly recommended!',
    initials:'DS', color:'bg-blue-600',
  },
  {
    name:'Shivam Tripathi', role:'Local Guide · 9 Reviews', time:'1 week ago',
    text:'Excellent service and quality. The staff — especially Ayush Awasthi — is very professional and honest. The work was completed efficiently without any delay.',
    initials:'ST', color:'bg-fire',
  },
  {
    name:'Sandip Gupta', role:'Verified Customer', time:'1 year ago',
    text:'Best solar installation services in Lucknow! The entire process from consultation to installation was smooth and professional. Very happy with the results.',
    initials:'SG', color:'bg-moss',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="sec-divider mb-0" />
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(15,118,110,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-pebble text-xs font-body uppercase tracking-widest mb-4">Customer Reviews</p>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-ink leading-tight">
              What Our Customers<br /><span className="solar-text">Are Saying</span>
            </h2>
          </div>
          <div className="card-flat rounded-2xl px-7 py-5 text-center flex-shrink-0 shadow-md">
            <div className="font-display font-black text-5xl text-solar mb-1">5.0</div>
            <div className="flex justify-center gap-0.5 mb-1">
              {[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 text-solar-bright" fill="currentColor" />)}
            </div>
            <div className="text-pebble text-xs font-body">10 Google Reviews</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map(({ name, role, time, text, initials, color }) => (
            <div key={name} className="card rounded-2xl p-6 flex flex-col">
              <Quote className="w-6 h-6 text-solar/20 mb-4" fill="currentColor" />
              <p className="text-graphite text-sm font-body leading-relaxed flex-1 mb-5">"{text}"</p>
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_,i) => <Star key={i} className="w-3.5 h-3.5 text-solar-bright" fill="currentColor" />)}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                <div className={`${color} w-9 h-9 rounded-full flex items-center justify-center font-display font-black text-xs text-white flex-shrink-0`}>
                  {initials}
                </div>
                <div>
                  <div className="font-display font-bold text-ink text-sm">{name}</div>
                  <div className="text-pebble text-xs font-body">{role} · {time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="https://g.page/r/review" target="_blank" rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm">
            Write a Google Review →
          </a>
        </div>
      </div>
    </section>
  )
}