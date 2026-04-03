import { useState, useEffect } from 'react'
import { dashboardApi, bookingsApi } from '../api'
import { BedDouble, Users, CalendarCheck, TrendingUp, DoorOpen, Wrench, CheckCircle2 } from 'lucide-react'

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div className="fade-in" style={{
      background: 'var(--dark-2)',
      border: '1px solid var(--dark-4)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: accent || 'var(--gold)',
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--mid)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
            {label}
          </div>
          <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', color: 'var(--white)', lineHeight: 1 }}>
            {value}
          </div>
          {sub && <div style={{ fontSize: '0.75rem', color: 'var(--mid)', marginTop: 6 }}>{sub}</div>}
        </div>
        <div style={{
          background: `rgba(201,168,76,0.08)`,
          borderRadius: 8,
          padding: 10,
          color: accent || 'var(--gold)',
        }}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  )
}

function RoomBar({ label, value, max, color }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.82rem' }}>
        <span style={{ color: 'var(--light)' }}>{label}</span>
        <span style={{ color: 'var(--mid)' }}>{value}</span>
      </div>
      <div style={{ height: 5, background: 'var(--dark-4)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${Math.round((value / Math.max(max, 1)) * 100)}%`,
          background: color,
          borderRadius: 3,
          transition: 'width 0.6s ease',
        }} />
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recentBookings, setRecentBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([dashboardApi.getStats(), bookingsApi.getAll()])
      .then(([s, b]) => {
        setStats(s.data)
        setRecentBookings(b.data.slice(0, 5))
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <div className="skeleton" style={{ height: 28, width: 200, marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 16, width: 140 }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 110, borderRadius: 12 }} />)}
      </div>
    </div>
  )

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '1.8rem', color: 'var(--white)' }}>Overview</h1>
        <div style={{ color: 'var(--mid)', fontSize: '0.85rem', marginTop: 4 }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard icon={BedDouble} label="Total Rooms" value={stats.totalRooms} sub={`${stats.availableRooms} available`} accent="var(--gold)" />
        <StatCard icon={TrendingUp} label="Occupancy Rate" value={`${stats.occupancyRate}%`} sub={`${stats.occupiedRooms} occupied`} accent="#6DBF85" />
        <StatCard icon={Users} label="Total Guests" value={stats.totalGuests} sub="Registered guests" accent="#6BAFD4" />
        <StatCard icon={CalendarCheck} label="Active Bookings" value={stats.confirmedBookings + stats.checkedInBookings} sub={`${stats.checkedInBookings} checked in`} accent="#D4A44C" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Room Status */}
        <div style={{ background: 'var(--dark-2)', border: '1px solid var(--dark-4)', borderRadius: 'var(--radius-lg)', padding: 24 }}>
          <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--mid)', marginBottom: 20 }}>Room Status</h3>
          <RoomBar label="Available" value={stats.availableRooms} max={stats.totalRooms} color="#6DBF85" />
          <RoomBar label="Occupied" value={stats.occupiedRooms} max={stats.totalRooms} color="#E07070" />
          <RoomBar label="Reserved" value={stats.totalRooms - stats.availableRooms - stats.occupiedRooms - stats.maintenanceRooms} max={stats.totalRooms} color="#6BAFD4" />
          <RoomBar label="Maintenance" value={stats.maintenanceRooms} max={stats.totalRooms} color="#D4A44C" />

          <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--dark-4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--mid)' }}>Total Revenue</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--gold)' }}>
              ${stats.totalRevenue?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Recent Bookings */}
        <div style={{ background: 'var(--dark-2)', border: '1px solid var(--dark-4)', borderRadius: 'var(--radius-lg)', padding: 24 }}>
          <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--mid)', marginBottom: 20 }}>Recent Bookings</h3>
          {recentBookings.length === 0 && <div style={{ color: 'var(--mid)', fontSize: '0.85rem' }}>No bookings yet</div>}
          {recentBookings.map(b => (
            <div key={b.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              paddingBottom: 12, marginBottom: 12,
              borderBottom: '1px solid var(--dark-4)',
            }}>
              <div>
                <div style={{ fontSize: '0.88rem', color: 'var(--light)', fontWeight: 500 }}>
                  {b.guest?.firstName} {b.guest?.lastName}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--mid)', marginTop: 2 }}>
                  Room {b.room?.roomNumber} · {b.checkInDate} → {b.checkOutDate}
                </div>
              </div>
              <span className={`badge badge-${b.status?.toLowerCase()}`}>{b.status?.replace('_', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
