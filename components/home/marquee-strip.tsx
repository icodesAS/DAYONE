const items = [
  'locked in',
  'Day 1 to Day 90',
  'free trial',
  "women's batch",
  'no cap, the prices are on this site',
]

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span className="px-4 font-body text-base font-semibold whitespace-nowrap text-text-on-floor">
            {item}
          </span>
          <span aria-hidden="true" className="font-body text-base font-bold text-signal">
            ·
          </span>
        </span>
      ))}
    </div>
  )
}

export function MarqueeStrip() {
  return (
    <div
      aria-label="Gym highlights"
      tabIndex={0}
      className="marquee overflow-hidden border-y border-floor-line bg-floor-2 py-4 focus-visible:outline-offset-[-2px]"
    >
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup />
        <div aria-hidden="true" className="flex shrink-0">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </div>
  )
}
