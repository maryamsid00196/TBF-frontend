import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { CONTENT } from '../content/services'

const CORE = ['ai-automation', 'website-development', 'media'] as const

/** Homepage block that links to the three priority service pages with descriptive anchor text. */
export default function CoreServices() {
  return (
    <section id="core-services" className="relative overflow-hidden py-20 lg:py-24 bg-primary scroll-mt-24">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="section-label text-cyan-300 mb-3">Our core services</p>
          <h2 className="font-heading text-3xl lg:text-5xl font-bold text-white tracking-tight">
            AI automation, websites and media production in Dubai
          </h2>
          <p className="mt-4 text-lg text-white/65 leading-relaxed">
            Time Business Group helps businesses in Dubai, the UAE and beyond grow with three services that work best
            together: AI automation that takes repetitive work off your team, websites that rank and convert, and media
            production that gives you content worth posting.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CORE.map((slug) => {
            const c = CONTENT[slug]
            return (
              <Link
                key={slug}
                to={`/services/${slug}`}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d1324]/85 p-7 transition hover:-translate-y-1 hover:border-white/25"
              >
                <span className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)` }} />
                <h3 className="font-heading text-2xl font-semibold text-white">{c.name} in Dubai</h3>
                <p className="mt-3 text-white/60 leading-relaxed">{c.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: c.accent }}>
                  Explore {c.name.toLowerCase()} <FiArrowRight className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
