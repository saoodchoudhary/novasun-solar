const row1 = [
  { emoji:'⚡', text:'500+ Successful Installations'      },
  { emoji:'💰', text:'Up to 60% Government Subsidy'       },
  { emoji:'☀️', text:'PM Surya Ghar Yojana Registered'    },
  { emoji:'🔧', text:'25-Year Panel Warranty'             },
  { emoji:'🏆', text:"Lucknow's #1 Solar Company"         },
]
const row2 = [
  { emoji:'💡', text:'300 Free Electricity Units / Month' },
  { emoji:'🌟', text:'5.0 Star Google Rating'             },
  { emoji:'🏦', text:'Solar Loan at Just 7% Interest'     },
  { emoji:'🤝', text:'Free Site Survey — No Commitment'   },
  { emoji:'📍', text:'Proudly Based in Lucknow, UP'       },
]

function TickerRow({ items, reverse = false }) {
  return (
    <div className="flex overflow-hidden py-1.5">
      <div
        className="flex shrink-0 whitespace-nowrap"
        style={{
          animation: `marquee 32s linear infinite ${reverse ? 'reverse' : 'normal'}`,
        }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2.5 mx-2.5 px-4 py-2 rounded-full select-none"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.10)',
            }}
          >
            <span className="text-sm leading-none">{item.emoji}</span>
            <span
              className="font-body font-medium tracking-wide whitespace-nowrap"
              style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.75)' }}
            >
              {item.text}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Ticker() {
  return (
    <div className="relative overflow-hidden bg-ink" style={{ borderTop:'2px solid transparent', borderImage:'linear-gradient(90deg,#F59E0B,#EA580C,#F59E0B) 1' }}>

      {/* Left fade mask */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background:'linear-gradient(to right, #1C1917, transparent)' }}
      />
      {/* Right fade mask */}
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background:'linear-gradient(to left, #1C1917, transparent)' }}
      />

      {/* Subtle warm glow center */}
      <div
        className="absolute inset-x-0 top-0 bottom-0 pointer-events-none"
        style={{ background:'radial-gradient(ellipse 60% 100% at 50% 50%, rgba(245,158,11,0.04), transparent)' }}
      />

      <div className="py-2.5 space-y-1">
        <TickerRow items={row1} reverse={false} />
        <TickerRow items={row2} reverse={true}  />
      </div>

      {/* Bottom border */}
      <div
        className="absolute bottom-0 inset-x-0 h-px"
        style={{ background:'linear-gradient(90deg, transparent, rgba(245,158,11,0.25), transparent)' }}
      />
    </div>
  )
}