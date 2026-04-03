import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, BedDouble, Users, CalendarCheck } from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/rooms',     icon: BedDouble,       label: 'Rooms' },
  { to: '/guests',    icon: Users,            label: 'Guests' },
  { to: '/bookings',  icon: CalendarCheck,    label: 'Bookings' },
]

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: 220,
        minHeight: '100vh',
        background: 'var(--dark-2)',
        borderRight: '1px solid var(--dark-4)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0, left: 0, bottom: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid var(--dark-4)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', letterSpacing: '0.02em' }}>
            Aurum
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--mid)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 2 }}>
            Hotel Management
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '16px 12px', flex: 1 }}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 'var(--radius)',
              marginBottom: 2,
              color: isActive ? 'var(--gold)' : 'var(--mid)',
              background: isActive ? 'rgba(201,168,76,0.08)' : 'transparent',
              fontWeight: isActive ? 500 : 400,
              fontSize: '0.88rem',
              transition: 'var(--transition)',
              borderLeft: isActive ? '2px solid var(--gold)' : '2px solid transparent',
            })}>
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--dark-4)', fontSize: '0.7rem', color: 'var(--dark-5)' }}>
          H2 · In-Memory DB
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft: 220, flex: 1, padding: '32px', minHeight: '100vh', background: 'var(--dark)' }}>
        <Outlet />
      </main>
    </div>
  )
}
