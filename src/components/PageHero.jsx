export default function PageHero({ badge, title, highlight, description, breadcrumbs }) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-sand">
      <div className="absolute inset-0 gridbg opacity-50" />
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.18) 0%, rgba(234,88,12,0.06) 50%, transparent 70%)' }} />
      <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-cream to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {breadcrumbs && (
          <div className="flex items-center gap-2 text-xs font-body text-pebble mb-8">
            {breadcrumbs.map((c,i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span className="text-black/15">/</span>}
                <span className={i === breadcrumbs.length-1 ? 'text-solar font-medium' : ''}>{c}</span>
              </span>
            ))}
          </div>
        )}
        {badge && (
          <div className="inline-flex items-center gap-2 badge-solar rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 bg-solar rounded-full animate-pulse" />
            <span className="text-xs font-body font-semibold tracking-wider uppercase">{badge}</span>
          </div>
        )}
        <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.08] mb-5">
          {title}{highlight && <> <span className="solar-text">{highlight}</span></>}
        </h1>
        {description && (
          <p className="text-graphite text-lg font-body max-w-2xl leading-relaxed">{description}</p>
        )}
      </div>
    </section>
  )
}