import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import {
  Bell,
  CalendarDays,
  CalendarClock,
  LayoutDashboard,
  Menu,
  Search,
  Sparkles,
  X,
  Droplets,
  LogOut,
  Globe2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Container from '../components/ui/Container'
import { useAuth } from '../context/AuthContext'
import { siteConfig } from '../data/siteConfig'

interface AdminNavItem {
  label: string
  to: string
  icon: LucideIcon
}

const adminNavItems: AdminNavItem[] = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard },
  { label: 'Appointments', to: '/admin/appointments', icon: CalendarDays },
  { label: 'Availability', to: '/admin/availability', icon: CalendarClock },
  { label: 'Treatments', to: '/admin/treatments', icon: Droplets },
]

function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const accountMenuRef = useRef<HTMLDivElement>(null)
  const avatarButtonRef = useRef<HTMLButtonElement>(null)
  const pageTitle =
    location.pathname === '/admin/appointments/new'
      ? 'New Appointment'
      : adminNavItems.find((item) => item.to === location.pathname)?.label ??
        'Dashboard'

  useEffect(() => {
    if (!drawerOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [drawerOpen])

  useEffect(() => {
    if (!accountMenuOpen) return
    accountMenuRef.current
      ?.querySelector<HTMLElement>('[role="menuitem"]')
      ?.focus()

    const closeWhenOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target)
      ) {
        setAccountMenuOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false)
        avatarButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeWhenOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeWhenOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [accountMenuOpen])

  const handleAccountMenuKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    )
    if (items.length === 0) return
    event.preventDefault()
    const currentIndex = items.findIndex(
      (item) => item === document.activeElement,
    )
    const step = event.key === 'ArrowDown' ? 1 : -1
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + step + items.length) % items.length
    items[nextIndex]?.focus()
  }

  const handleLogout = () => {
    setAccountMenuOpen(false)
    logout()
    navigate('/admin/login', { replace: true })
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center justify-between border-b border-line px-5">
        <NavLink to="/admin" className="flex items-center gap-2.5 rounded-lg">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-white">
            <Sparkles aria-hidden="true" size={19} />
          </span>
          <span className="font-display text-base font-bold text-navy">
            {siteConfig.name}
            <span className="ml-1 font-sans text-xs font-medium text-muted">Admin</span>
          </span>
        </NavLink>
        <button
          type="button"
          aria-label="Close admin navigation"
          className="inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-surface md:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <X aria-hidden="true" size={19} />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 space-y-1 px-3 py-5">
        {adminNavItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/admin'}
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-soft text-primary-deep'
                  : 'text-muted hover:bg-surface hover:text-ink'
              }`
            }
          >
            <Icon aria-hidden="true" size={19} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-line p-4">
        <p className="text-xs leading-5 text-muted">
          Admin area
          <br />
          Frontend preview
        </p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-surface md:flex">
      <aside className="hidden w-64 shrink-0 border-r border-line md:block">
        {sidebar}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close admin navigation"
            className="absolute inset-0 bg-navy/40"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 h-full w-[min(18rem,85vw)] border-r border-line shadow-xl">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-line bg-white">
          <Container className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open admin navigation"
                aria-expanded={drawerOpen}
                className="inline-flex size-10 items-center justify-center rounded-xl text-ink hover:bg-surface md:hidden"
                onClick={() => setDrawerOpen(true)}
              >
                <Menu aria-hidden="true" size={21} />
              </button>
              <h1 className="text-lg font-bold text-ink">{pageTitle}</h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <label className="relative hidden sm:block">
                <span className="sr-only">Search dashboard</span>
                <Search
                  aria-hidden="true"
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="search"
                  placeholder="Search..."
                  className="h-10 w-44 rounded-xl border border-line bg-white pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none lg:w-60"
                />
              </label>
              <button
                type="button"
                aria-label="Notifications"
                className="relative inline-flex size-10 items-center justify-center rounded-xl text-muted hover:bg-surface hover:text-ink"
              >
                <Bell aria-hidden="true" size={19} />
                <span className="absolute right-2 top-2 size-2 rounded-full bg-primary" />
              </button>
              <div ref={accountMenuRef} className="relative">
                <button
                  ref={avatarButtonRef}
                  type="button"
                  aria-label="Open account menu"
                  aria-haspopup="menu"
                  aria-expanded={accountMenuOpen}
                  aria-controls="admin-account-menu"
                  className="inline-flex size-10 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary-deep transition-colors hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  onClick={() => setAccountMenuOpen((open) => !open)}
                >
                  DC
                </button>
                {accountMenuOpen && (
                  <div
                    id="admin-account-menu"
                    role="menu"
                    aria-label="Account options"
                    className="absolute right-0 top-full z-50 mt-2 w-52 rounded-2xl border border-line bg-white p-2 shadow-xl"
                    onKeyDown={handleAccountMenuKeyDown}
                  >
                    <Link
                      to="/"
                      role="menuitem"
                      className="flex h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                      onClick={() => setAccountMenuOpen(false)}
                    >
                      <Globe2 aria-hidden="true" size={17} />
                      View Website
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      className="flex h-10 w-full items-center gap-2.5 rounded-xl px-3 text-left text-sm font-medium text-danger hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                      onClick={handleLogout}
                    >
                      <LogOut aria-hidden="true" size={17} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </header>

        <main className="min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
