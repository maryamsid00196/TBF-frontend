import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-24 bg-primary text-center">
      <p className="font-mono text-sm text-cyan-300">404</p>
      <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-bold text-white">Page not found</h1>
      <p className="mt-4 max-w-md text-white/60">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-glow px-6 py-3 font-semibold text-white">Go home</Link>
        <Link to="/services" className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white/90 hover:text-white">
          See our services
        </Link>
      </div>
    </section>
  )
}
