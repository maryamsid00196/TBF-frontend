import { Link } from 'react-router-dom'
import { FiArrowRight, FiLinkedin } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import SectionBackdrop from '../components/SectionBackdrop'
import {
  OurStorySection,
  DifferentiatorsSection,
  LogosSection,
  TestimonialsSection,
  AboutCTASection,
} from '../components/aboutSections'
import { CONTACT_ADDRESS, CONTACT_PHONE_DISPLAY, WHATSAPP_DISPLAY } from '../constants/contact'
import { TEAM } from '../content/team'

const FACTS: [string, string][] = [
  ['Company', 'Time Business Group (TBG)'],
  ['Founded', '2010'],
  ['Headquarters', CONTACT_ADDRESS],
  ['Presence', 'UAE, USA and Asia'],
  ['Divisions', 'Software & AI, and Media'],
  ['Phone', CONTACT_PHONE_DISPLAY],
  ['WhatsApp', WHATSAPP_DISPLAY],
]

const SERVICES = [
  { to: '/services/ai-automation', label: 'AI Automation', text: 'AI pipelines, agents and workflow automation.' },
  { to: '/services/website-development', label: 'Website Development', text: 'Websites, e-commerce and web apps.' },
  { to: '/services/media', label: 'Media Production', text: 'Commercials, CGI, AI video and social content.' },
  { to: '/services/software-development', label: 'Software & Mobile Apps', text: 'Custom software and iOS/Android apps.' },
]

export default function About() {
  return (
    <>
      <PageHero
        label="About TBG"
        title="Software, AI and media,"
        highlight="under one roof since 2010."
        description="Time Business Group is a technology and media company headquartered in Dubai. We build AI automation, websites and apps, and produce video and social content, so businesses get one accountable partner instead of many agencies."
        crumbs={[{ label: 'About' }]}
      />

      <section id="at-a-glance" className="relative overflow-hidden py-20 bg-surface scroll-mt-24">
        <SectionBackdrop variant="surface" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">Who we are</h2>
            <div className="mt-6 space-y-5 text-lg text-white/70 leading-relaxed">
              <p>
                Time Business Group (TBG) was founded in 2010 to give clients one partner for both technology and
                creative work. We expanded across Asia in 2012, into the USA in 2016 and opened in the UAE in 2024,
                where our Dubai office on Sheikh Zayed Road now leads the business.
              </p>
              <p>
                Our Software &amp; AI division builds AI automation, websites, web apps and mobile apps. Our Media
                division produces commercials, brand films, CGI, AI video, photography and social media content. The
                two teams work together every day: our AI content pipeline publishes the footage our crew shoots, and
                our engineers build the websites that showcase it.
              </p>
              <p>
                We have worked with broadcasters, studios, nonprofits and growing businesses, including ICNA Relief,
                Neo TV, Muslim Network TV, Artal Productions, Invar Studios, Justice For All, Good Karma LA and
                Superior University.
              </p>
            </div>
          </div>
          <dl className="self-start rounded-2xl border border-white/10 bg-[#0d1324]/80 divide-y divide-white/10">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-4 px-6 py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-white/45 pt-1">{k}</dt>
                <dd className="col-span-2 text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <OurStorySection />

      {TEAM.length > 0 && (
        <section id="team" className="relative overflow-hidden py-20 bg-primary scroll-mt-24">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">Leadership</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((m) => (
                <div key={m.name} className="rounded-2xl border border-white/10 bg-[#0d1324]/80 p-6">
                  {m.photo && <img src={m.photo} alt={m.name} className="h-20 w-20 rounded-full object-cover" />}
                  <h3 className="mt-4 font-heading text-lg font-semibold text-white">{m.name}</h3>
                  <p className="text-sm text-white/55">{m.role}</p>
                  {m.bio && <p className="mt-3 text-sm text-white/65 leading-relaxed">{m.bio}</p>}
                  {m.linkedin && (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300">
                      <FiLinkedin /> LinkedIn
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <DifferentiatorsSection />

      <section className="relative overflow-hidden py-20 bg-primary">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">What we do</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <Link key={s.to} to={s.to} className="group rounded-2xl border border-white/10 bg-[#0d1324]/80 p-6 transition hover:-translate-y-1 hover:border-white/25">
                <h3 className="font-heading text-lg font-semibold text-white">{s.label}</h3>
                <p className="mt-2 text-sm text-white/60">{s.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                  Learn more <FiArrowRight className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LogosSection />
      <TestimonialsSection />
      <AboutCTASection />
    </>
  )
}
