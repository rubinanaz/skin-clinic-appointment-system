import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import { siteConfig } from '../data/siteConfig'

function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 8)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'text-primary' : 'text-muted hover:text-ink'
    }`

  return (
    <div className="flex min-h-screen flex-col">
      <header
        className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow ${
          hasScrolled ? 'border-line shadow-sm' : 'border-transparent'
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-5">
          <NavLink
            to="/"
            end
            className="flex shrink-0 items-center gap-2.5 rounded-lg"
            aria-label={`${siteConfig.fullName} home`}
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-white">
              <Sparkles aria-hidden="true" size={21} />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-navy">
              {siteConfig.name}
            </span>
          </NavLink>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {siteConfig.publicLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button to="/book">Book Appointment</Button>
          </div>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl text-ink hover:bg-surface md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </Container>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-line bg-white px-4 py-4 shadow-lg md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:px-2">
              {siteConfig.publicLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium ${
                      isActive
                        ? 'bg-primary-light text-primary-deep'
                        : 'text-ink hover:bg-surface'
                    }`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <Button
                to="/book"
                className="mt-2 w-full"
                onClick={() => setMenuOpen(false)}
              >
                Book Appointment
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-navy text-white">
        <Container className="py-14 md:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <NavLink to="/" className="inline-flex items-center gap-2.5 rounded-lg">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-white">
                  <Sparkles aria-hidden="true" size={21} />
                </span>
                <span className="font-display text-lg font-bold">{siteConfig.name}</span>
              </NavLink>
              <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">
                {siteConfig.description}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">Quick Links</h2>
              <ul className="mt-4 space-y-3">
                {siteConfig.publicLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className="rounded text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">Treatments</h2>
              <ul className="mt-4 space-y-3">
                {siteConfig.treatmentLinks.map((link) => (
                  <li key={link.label}>
                    <NavLink
                      to={link.to}
                      className="inline-flex items-center gap-1 rounded text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" size={13} />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">Contact</h2>
              <address className="mt-4 space-y-3 not-italic">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-start gap-3 rounded text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <Phone aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
                  {siteConfig.phone}
                </a>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-start gap-3 rounded text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <Mail aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
                  {siteConfig.email}
                </a>
                <p className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                  <MapPin aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
                  <span>
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}
                  </span>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-700 pt-6 text-sm text-slate-400">
            <p>
              © {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
            </p>
          </div>
        </Container>
      </footer>
    </div>
  )
}

export default PublicLayout
