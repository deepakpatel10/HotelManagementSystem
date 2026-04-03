import { useState, useEffect } from 'react'
import { roomsApi } from '../api'
import toast from 'react-hot-toast'
import Modal from '../components/Modal'
import { Field, Input, Select, Textarea, Btn, Row, Col } from '../components/FormFields'
import { Plus, Pencil, Trash2, BedDouble, RefreshCw } from 'lucide-react'

const TYPES = ['STANDARD', 'DELUXE', 'SUITE', 'PENTHOUSE']
const STATUSES = ['AVAILABLE', 'OCCUPIED', 'MAINTENANCE', 'RESERVED']

const emptyRoom = { roomNumber: '', type: 'STANDARD', pricePerNight: '', capacity: 2, description: '', status: 'AVAILABLE' }

export default function Rooms() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyRoom)
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    roomsApi.getAll().then(r => setRooms(r.data)).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(emptyRoom); setModalOpen(true) }
  const openEdit = (room) => { setEditing(room); setForm({ ...room }); setModalOpen(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = { ...form, pricePerNight: parseFloat(form.pricePerNight), capacity: parseInt(form.capacity) }
      if (editing) {
        await roomsApi.update(editing.id, payload)
        toast.success('Room updated')
      } else {
        await roomsApi.create(payload)
        toast.success('Room created')
      }
      setModalOpen(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (room) => {
    if (!confirm(`Delete room ${room.roomNumber}?`)) return
    try {
      await roomsApi.delete(room.id)
      toast.success('Room deleted')
      load()
    } catch {
      toast.error('Cannot delete — room may have active bookings')
    }
  }

  const handleStatusChange = async (room, status) => {
    try {
      await roomsApi.updateStatus(room.id, status)
      toast.success('Status updated')
      load()
    } catch {
      toast.error('Failed to update status')
    }
  }

  const filtered = filterStatus === 'ALL' ? rooms : rooms.filter(r => r.status === filterStatus)

  const typeColors = { STANDARD: '#6BAFD4', DELUXE: '#D4A44C', SUITE: '#C97AB8', PENTHOUSE: '#6DBF85' }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', color: 'var(--white)' }}>Rooms</h1>
          <div style={{ color: 'var(--mid)', fontSize: '0.85rem', marginTop: 4 }}>{rooms.length} total rooms</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn variant="ghost" onClick={load}><RefreshCw size={14} /> Refresh</Btn>
          <Btn onClick={openCreate}><Plus size={15} /> Add Room</Btn>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
        {['ALL', ...STATUSES].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{
            padding: '5px 14px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 500,
            border: 'none', cursor: 'pointer',
            background: filterStatus === s ? 'var(--gold)' : 'var(--dark-3)',
            color: filterStatus === s ? 'var(--dark)' : 'var(--mid)',
            transition: 'var(--transition)',
          }}>
            {s} {s !== 'ALL' && `(${rooms.filter(r => r.status === s).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: 160, borderRadius: 12 }} />)}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {filtered.map(room => (
            <div key={room.id} className="fade-in" style={{
              background: 'var(--dark-2)',
              border: '1px solid var(--dark-4)',
              borderRadius: 'var(--radius-lg)',
              padding: 20,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: typeColors[room.type] }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--white)' }}>
                    Room {room.roomNumber}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: typeColors[room.type], textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2 }}>
                    {room.type}
                  </div>
                </div>
                <span className={`badge badge-${room.status?.toLowerCase()}`}>{room.status}</span>
              </div>

              <div style={{ fontSize: '0.82rem', color: 'var(--mid)', marginBottom: 14, minHeight: 36 }}>
                {room.description}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gold)' }}>
                  ${room.pricePerNight}<span style={{ fontSize: '0.7rem', color: 'var(--mid)', fontFamily: 'var(--font-body)' }}>/night</span>
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--mid)' }}>
                  <BedDouble size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Capacity {room.capacity}
                </span>
              </div>

              {/* Quick status change */}
              <select
                value={room.status}
                onChange={e => handleStatusChange(room, e.target.value)}
                style={{
                  width: '100%', background: 'var(--dark-3)', border: '1px solid var(--dark-5)',
                  borderRadius: 'var(--radius)', color: 'var(--mid)', padding: '6px 10px',
                  fontSize: '0.78rem', marginBottom: 12, cursor: 'pointer',
                }}
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>

              <div style={{ display: 'flex', gap: 8 }}>
                <Btn small variant="secondary" style={{ flex: 1 }} onClick={() => openEdit(room)}>
                  <Pencil size={13} /> Edit
                </Btn>
                <Btn small variant="danger" onClick={() => handleDelete(room)}>
                  <Trash2 size={13} />
                </Btn>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? `Edit Room ${editing.roomNumber}` : 'Add New Room'}>
        <form onSubmit={handleSubmit}>
          <Row>
            <Col>
              <Field label="Room Number">
                <Input value={form.roomNumber} onChange={e => setForm(p => ({ ...p, roomNumber: e.target.value }))} required />
              </Field>
            </Col>
            <Col>
              <Field label="Type">
                <Select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                  {TYPES.map(t => <option key={t}>{t}</option>)}
                </Select>
              </Field>
            </Col>
          </Row>
          <Row>
            <Col>
              <Field label="Price per Night ($)">
                <Input type="number" step="0.01" value={form.pricePerNight} onChange={e => setForm(p => ({ ...p, pricePerNight: e.target.value }))} required />
              </Field>
            </Col>
            <Col>
              <Field label="Capacity">
                <Input type="number" min="1" max="20" value={form.capacity} onChange={e => setForm(p => ({ ...p, capacity: e.target.value }))} required />
              </Field>
            </Col>
          </Row>
          <Field label="Status">
            <Select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </Select>
          </Field>
          <Field label="Description">
            <Textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </Field>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <Btn type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save Changes' : 'Create Room'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  )
}
