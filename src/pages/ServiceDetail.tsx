import { useEffect } from 'react'
import { useParams, Link, Navigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import { useContactModal } from '../context/ContactModalContext'
import CaseStudies from '../components/CaseStudies'
import Showreel from '../components/Showreel'
import PageHero, { CTABand } from '../components/PageHero'
import SectionBackdrop from '../components/SectionBackdrop'
import { CONTENT, type Block, type ServiceContent } from '../content/services'


function ServiceBlock({
  block,
  index,
  accent,
  onRequest,
}: {
  block: Block
  index: number
  accent: string
  onRequest: (interest: string) => void
}) {
  const alt = index % 2 === 1
  return (
    <section id={block.id} className={`relative overflow-hidden py-20 lg:py-24 scroll-mt-24 ${alt ? 'bg-primary' : 'bg-surface'}`}>
      {!alt && <SectionBackdrop variant="surface" />}
      <div
        className={`absolute top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full blur-[120px] opacity-25 pointer-events-none ${alt ? '-left-40' : '-right-40'}`}
        style={{ background: accent }}
        aria-hidden
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="lg:col-span-5 lg:sticky lg:top-28 self-start"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-white/30">{String(index + 1).padStart(2, '0')}</span>
            <span
              className="section-label"
              style={{ color: accent, background: `${accent}1a`, borderColor: `${accent}40` }}
            >
              {block.label}
            </span>
          </div>
          <h2 className="mt-4 font-heading text-3xl lg:text-5xl font-bold text-white tracking-tight">{block.title}</h2>
          <p className="mt-4 text-lg text-white/65 leading-relaxed">{block.description}</p>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <FiCheck className="mt-0.5 shrink-0" style={{ color: accent }} />
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">Ideal for: </span>
              {block.idealFor}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequest(block.serviceInterest)}
            className="group mt-8 inline-flex items-center gap-2 btn-glow px-6 py-3.5 font-semibold text-white"
          >
            Request this service
            <FiArrowRight className="transition group-hover:translate-x-1" />
          </button>
          {block.more && (
            <Link
              to={block.more.to}
              className="group mt-4 ml-1 inline-flex items-center gap-2 text-sm font-semibold sm:ml-4"
              style={{ color: accent }}
            >
              {block.more.label}
              <FiArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          )}
        </motion.div>

        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          {block.features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1324]/80 p-6 transition hover:-translate-y-1 hover:border-white/20 ${
                block.features.length % 2 === 1 && i === block.features.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <div
                className="absolute inset-x-0 top-0 h-px opacity-0 transition group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
              />
              <span className="font-mono text-xs" style={{ color: accent }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function IntroSection({ c }: { c: ServiceContent }) {
  return (
    <section id="overview" className="relative overflow-hidden py-20 lg:py-24 bg-surface scroll-mt-24">
      <SectionBackdrop variant="surface" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">{c.intro.heading}</h2>
        <div className="mt-6 space-y-5 text-lg text-white/70 leading-relaxed">
          {c.intro.paragraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection({ c }: { c: ServiceContent }) {
  if (!c.process) return null
  return (
    <section id="process" className="relative overflow-hidden py-20 lg:py-24 bg-primary scroll-mt-24">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight text-center">{c.process.heading}</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-5">
          {c.process.steps.map((st, i) => (
            <li key={st.title} className="rounded-2xl border border-white/10 bg-[#0d1324]/80 p-6">
              <span className="font-mono text-xs" style={{ color: c.accent }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-white">{st.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">{st.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function FaqSection({ c }: { c: ServiceContent }) {
  return (
    <section id="faq" className="relative overflow-hidden py-20 lg:py-24 bg-surface scroll-mt-24">
      <SectionBackdrop variant="surface" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3" style={{ color: c.accent, background: `${c.accent}1a`, borderColor: `${c.accent}40` }}>
          FAQ
        </p>
        <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
          {c.name}: frequently asked questions
        </h2>
        <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0d1324]/80">
          {c.faqs.map((f, i) => (
            <details key={f.q} className="group p-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-white">
                <h3 className="text-lg">{f.q}</h3>
                <span className="shrink-0 text-2xl leading-none text-white/40 transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-white/65 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function RelatedSection({ c }: { c: ServiceContent }) {
  const items = c.related.map((slug) => ({ slug, s: CONTENT[slug] })).filter((x) => x.s)
  if (!items.length) return null
  return (
    <section className="relative overflow-hidden py-16 bg-primary">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white tracking-tight">Related services</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {items.map(({ slug, s }) => (
            <Link
              key={slug}
              to={`/services/${slug}`}
              className="group rounded-2xl border border-white/10 bg-[#0d1324]/80 p-6 transition hover:-translate-y-1 hover:border-white/25"
            >
              <p className="font-mono text-xs uppercase tracking-wider" style={{ color: s.accent }}>
                {s.label}
              </p>
              <h3 className="mt-3 font-heading text-xl font-semibold text-white">{s.name}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed line-clamp-3">{s.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/80 group-hover:text-white">
                Learn more <FiArrowRight className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { openModal } = useContactModal()
  const { hash } = useLocation()

  useEffect(() => {
    const id = hash?.replace(/^#/, '')
    if (!id) return
    const timer = window.setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      120,
    )
    return () => window.clearTimeout(timer)
  }, [hash, slug])

  if (slug === 'content-creation') {
    return <Navigate to="/services/media" replace />
  }
  if (slug === 'real-estate') {
    return <Navigate to="/services" replace />
  }

  const c = slug ? CONTENT[slug] : null

  if (!c) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 bg-primary">
        <p className="text-white/70">Service not found.</p>
        <Link to="/services" className="mt-4 btn-glow px-5 py-2.5 text-white font-medium">Back to Services</Link>
      </div>
    )
  }

  const jumpLinks = [
    ...(slug === 'software-development' ? [{ id: 'work', label: 'Our work' }] : []),
    ...(slug === 'media' ? [{ id: 'portfolio', label: 'Showreel' }] : []),
    ...c.blocks.map((b) => ({ id: b.id, label: b.title })),
    { id: 'faq', label: 'FAQ' },
  ]

  const request = (interest: string) => openModal({ service_interest: interest })

  return (
    <>
      <PageHero
        label={c.label}
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        accent={c.accent}
        crumbs={[{ label: 'Services', to: '/services' }, { label: c.name }]}
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap gap-8 text-sm">
            {c.stats.map(([v, l]) => (
              <div key={l}>
                <p className="font-heading text-3xl font-bold text-white">{v}</p>
                <p className="text-white/50">{l}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {jumpLinks.map((j) => (
              <a
                key={j.id}
                href={`#${j.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(j.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75 backdrop-blur transition hover:border-cyan-300/50 hover:text-white"
              >
                {j.label}
              </a>
            ))}
          </div>
        </div>
      </PageHero>

      <IntroSection c={c} />

      {slug === 'software-development' && <CaseStudies />}
      {slug === 'media' && (
        <div id="portfolio" className="scroll-mt-20">
          <Showreel />
        </div>
      )}

      {c.blocks.map((b, i) => (
        <ServiceBlock key={b.id} block={b} index={i} accent={c.accent} onRequest={request} />
      ))}

      <ProcessSection c={c} />

      <FaqSection c={c} />

      <RelatedSection c={c} />

      <CTABand title={c.cta} onPrimary={() => openModal({ service_interest: slug === 'software-development' ? 'Software Development' : c.name })} primaryLabel="Talk to our team" />
    </>
  )
}
