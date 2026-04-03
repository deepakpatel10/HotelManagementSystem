import { useState, useEffect } from 'react'
import { bookingsApi, guestsApi, roomsApi } from '../api'
import toast from 'react-hot-toast'
import Modal from '../components/Modal'
import { Field, Input, Select, Textarea, Btn, Row, Col } from '../components/FormFields'
import { Plus, LogIn, LogOut, XCircle, RefreshCw, CalendarCheck } from 'lucide-react'

const emptyForm = { guestId: '', roomId: '', checkInDate: '', checkOutDate: '', numGuests: 1, specialRequests: '' }

const today = () => new Date().toISOString().split('T')[0]

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const [guests, setGuests] = useState([])
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [filterStatus, setFilterStatus] = useState('ALL')

  const load = () => {
    setLoading(true)
    Promise.all([bookingsApi.getAll(), guestsApi.getAll(), roomsApi.getAll()])
      .then(([b, g, r]) => {
        setBookings(b.data)
        setGuests(g.data)
        setRooms(r.data)
      })
      .finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ ...emptyForm, checkInDate: today() }); setModalOpen(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await bookingsApi.create(form)
      toast.success('Booking created')
      setModalOpen(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create booking. Room may not be available.')
    } finally {
      setSaving(false)
    }
  }

  const handleCheckIn = async (id) => {
    try {
      await bookingsApi.checkIn(id)
      toast.success('Checked in successfully')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Check-in failed')
    }
  }

  const handleCheckOut = async (id) => {
    try {
      await bookingsApi.checkOut(id)
      toast.success('Checked out successfully')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Check-out failed')
    }
  }

  const handleCancel = async (id) => {
    if (!confirm('Cancel this booking?')) return
    try {
      await bookingsApi.cancel(id)
      toast.success('Booking cancelled')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot cancel')
    }
  }

  const STATUSES = ['ALL', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED']
  const filtered = filterStatus === 'ALL' ? bookings : bookings.filter(b => b.status === filterStatus)

  const nights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0
    return Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', color: 'var(--white)' }}>Bookings</h1>
          <div style={{ color: 'var(--mid)', fontSize: '0.85rem', marginTop: 4 }}>{bookings.length} total bookings</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn variant="ghost" onClick={load}><RefreshCw size={14} /> Refresh</Btn>
          <Btn onClick={openCreate}><Plus size={15} /> New Booking</Btn>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
        {STATUSES.map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{
            padding: '5px 14px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 500,
            border: 'none', cursor: 'pointer',
            background: filterStatus === s ? 'var(--gold)' : 'var(--dark-3)',
            color: filterStatus === s ? 'var(--dark)' : 'var(--mid)',
            transition: 'var(--transition)',
          }}>
            {s.replace('_', ' ')} {s !== 'ALL' && `(${bookings.filter(b => b.status === s).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 110, borderRadius: 12 }} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--mid)' }}>
          <CalendarCheck size={32} style={{ marginBottom: 12, opacity: 0.4 }} />
          <div>No bookings found</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(b => (
            <div key={b.id} className="fade-in" style={{
              background: 'var(--dark-2)',
              border: '1px solid var(--dark-4)',
              borderRadius: 'var(--radius-lg)',
              padding: '18px 20px',
              display: 'flex', alignItems: 'center', gap: 20,
            }}>
              {/* Booking ID */}
              <div style={{ textAlign: 'center', minWidth: 48 }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--mid)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>ID</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gold)' }}>#{b.id}</div>
              </div>

              <div style={{ width: 1, height: 48, background: 'var(--dark-4)' }} />

              {/* Guest */}
              <div style={{ flex: 1.2 }}>
                <div style={{ fontWeight: 500, color: 'var(--light)', fontSize: '0.92rem' }}>
                  {b.guest?.firstName} {b.guest?.lastName}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--mid)', marginTop: 2 }}>{b.guest?.email}</div>
              </div>

              {/* Room */}
              <div style={{ flex: 0.8 }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--mid)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Room</div>
                <div style={{ color: 'var(--light)', fontWeight: 500, marginTop: 2 }}>
                  {b.room?.roomNumber} <span style={{ fontSize: '0.75rem', color: 'var(--mid)' }}>({b.room?.type})</span>
                </div>
              </div>

              {/* Dates */}
              <div style={{ flex: 1.2 }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--light)' }}>
                  {b.checkInDate} <span style={{ color: 'var(--mid)' }}>→</span> {b.checkOutDate}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--mid)', marginTop: 2 }}>
                  {nights(b.checkInDate, b.checkOutDate)} night{nights(b.checkInDate, b.checkOutDate) !== 1 ? 's' : ''}
                  {b.numGuests > 1 ? ` · ${b.numGuests} guests` : ''}
                </div>
              </div>

              {/* Amount */}
              <div style={{ minWidth: 80, textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--gold)' }}>
                  ${b.totalAmount?.toFixed(2)}
                </div>
              </div>

              {/* Status */}
              <span className={`badge badge-${b.status?.toLowerCase()}`} style={{ minWidth: 90, justifyContent: 'center' }}>
                {b.status?.replace('_', ' ')}
              </span>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 6 }}>
                {b.status === 'CONFIRMED' && (
                  <Btn small variant="secondary" onClick={() => handleCheckIn(b.id)} title="Check In">
                    <LogIn size={13} />
                  </Btn>
                )}
                {b.status === 'CHECKED_IN' && (
                  <Btn small variant="secondary" onClick={() => handleCheckOut(b.id)} title="Check Out">
                    <LogOut size={13} />
                  </Btn>
                )}
                {(b.status === 'CONFIRMED' || b.status === 'CHECKED_IN') && (
                  <Btn small variant="danger" onClick={() => handleCancel(b.id)} title="Cancel">
                    <XCircle size={13} />
                  </Btn>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Booking Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="New Booking" width={560}>
        <form onSubmit={handleSubmit}>
          <Field label="Guest">
            <Select value={form.guestId} onChange={e => setForm(p => ({ ...p, guestId: e.target.value }))} required>
              <option value="">Select a guest…</option>
              {guests.map(g => <option key={g.id} value={g.id}>{g.firstName} {g.lastName} ({g.email})</option>)}
            </Select>
          </Field>

          <Field label="Room">
            <Select value={form.roomId} onChange={e => setForm(p => ({ ...p, roomId: e.target.value }))} required>
              <option value="">Select a room…</option>
              {rooms.filter(r => r.status === 'AVAILABLE' || r.status === 'RESERVED').map(r => (
                <option key={r.id} value={r.id}>
                  Room {r.roomNumber} — {r.type} — ${r.pricePerNight}/night ({r.status})
                </option>
              ))}
            </Select>
          </Field>

          <Row>
            <Col>
              <Field label="Check-in Date">
                <Input type="date" value={form.checkInDate} min={today()} onChange={e => setForm(p => ({ ...p, checkInDate: e.target.value }))} required />
              </Field>
            </Col>
            <Col>
              <Field label="Check-out Date">
                <Input type="date" value={form.checkOutDate} min={form.checkInDate || today()} onChange={e => setForm(p => ({ ...p, checkOutDate: e.target.value }))} required />
              </Field>
            </Col>
          </Row>

          {form.roomId && form.checkInDate && form.checkOutDate && (
            <div style={{
              background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 'var(--radius)', padding: '10px 14px', marginBottom: 16,
              fontSize: '0.82rem', color: 'var(--gold)',
            }}>
              {nights(form.checkInDate, form.checkOutDate)} nights ·&nbsp;
              Est. ${(rooms.find(r => r.id == form.roomId)?.pricePerNight * nights(form.checkInDate, form.checkOutDate)).toFixed(2)}
            </div>
          )}

          <Row>
            <Col>
              <Field label="Number of Guests">
                <Input type="number" min="1" max="10" value={form.numGuests} onChange={e => setForm(p => ({ ...p, numGuests: parseInt(e.target.value) }))} />
              </Field>
            </Col>
          </Row>

          <Field label="Special Requests">
            <Textarea value={form.specialRequests} onChange={e => setForm(p => ({ ...p, specialRequests: e.target.value }))} placeholder="Any special requests or notes…" />
          </Field>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <Btn type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Creating…' : 'Create Booking'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  )
}
