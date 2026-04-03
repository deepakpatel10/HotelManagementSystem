import { useState, useEffect } from 'react'
import { guestsApi } from '../api'
import toast from 'react-hot-toast'
import Modal from '../components/Modal'
import { Field, Input, Select, Btn, Row, Col } from '../components/FormFields'
import { Plus, Pencil, Trash2, Search, RefreshCw, User } from 'lucide-react'

const ID_TYPES = ['PASSPORT', 'DRIVERS_LICENSE', 'NATIONAL_ID']
const emptyGuest = { firstName: '', lastName: '', email: '', phone: '', address: '', idType: 'PASSPORT', idNumber: '' }

export default function Guests() {
  const [guests, setGuests] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyGuest)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    guestsApi.getAll().then(r => setGuests(r.data)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(emptyGuest); setModalOpen(true) }
  const openEdit = (g) => { setEditing(g); setForm({ ...g }); setModalOpen(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) {
        await guestsApi.update(editing.id, form)
        toast.success('Guest updated')
      } else {
        await guestsApi.create(form)
        toast.success('Guest registered')
      }
      setModalOpen(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (g) => {
    if (!confirm(`Remove guest ${g.firstName} ${g.lastName}?`)) return
    try {
      await guestsApi.delete(g.id)
      toast.success('Guest removed')
      load()
    } catch {
      toast.error('Cannot delete — guest may have bookings')
    }
  }

  const filtered = guests.filter(g =>
    `${g.firstName} ${g.lastName} ${g.email}`.toLowerCase().includes(search.toLowerCase())
  )

  const initials = (g) => `${g.firstName?.[0] || ''}${g.lastName?.[0] || ''}`.toUpperCase()

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', color: 'var(--white)' }}>Guests</h1>
          <div style={{ color: 'var(--mid)', fontSize: '0.85rem', marginTop: 4 }}>{guests.length} registered guests</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn variant="ghost" onClick={load}><RefreshCw size={14} /> Refresh</Btn>
          <Btn onClick={openCreate}><Plus size={15} /> Add Guest</Btn>
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 20, maxWidth: 360 }}>
        <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--mid)' }} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or email…"
          style={{
            width: '100%', background: 'var(--dark-2)', border: '1px solid var(--dark-4)',
            borderRadius: 'var(--radius)', color: 'var(--light)', padding: '9px 12px 9px 36px',
            fontSize: '0.88rem', outline: 'none',
          }}
        />
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[...Array(5)].map((_, i) => <div key={i} className="skeleton" style={{ height: 72, borderRadius: 10 }} />)}
        </div>
      ) : (
        <div style={{ background: 'var(--dark-2)', border: '1px solid var(--dark-4)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
          {filtered.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--mid)' }}>No guests found</div>
          )}
          {filtered.map((g, i) => (
            <div key={g.id} className="fade-in" style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '14px 20px',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--dark-4)' : 'none',
              transition: 'background var(--transition)',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--dark-3)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Avatar */}
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--dark-5), var(--dark-4))',
                border: '1px solid var(--dark-5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.78rem', fontWeight: 600, color: 'var(--gold)',
                flexShrink: 0,
              }}>
                {initials(g)}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 500, color: 'var(--light)', fontSize: '0.92rem' }}>
                  {g.firstName} {g.lastName}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--mid)', marginTop: 2 }}>
                  {g.email} {g.phone && `· ${g.phone}`}
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--mid)', textAlign: 'right', minWidth: 120 }}>
                <div style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.68rem', color: 'var(--dark-5)' }}>{g.idType?.replace('_', ' ')}</div>
                <div style={{ marginTop: 2 }}>{g.idNumber}</div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <Btn small variant="secondary" onClick={() => openEdit(g)}><Pencil size={13} /></Btn>
                <Btn small variant="danger" onClick={() => handleDelete(g)}><Trash2 size={13} /></Btn>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Guest' : 'Register New Guest'}>
        <form onSubmit={handleSubmit}>
          <Row>
            <Col><Field label="First Name"><Input value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} required /></Field></Col>
            <Col><Field label="Last Name"><Input value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} required /></Field></Col>
          </Row>
          <Field label="Email">
            <Input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
          </Field>
          <Row>
            <Col><Field label="Phone"><Input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} /></Field></Col>
            <Col>
              <Field label="ID Type">
                <Select value={form.idType} onChange={e => setForm(p => ({ ...p, idType: e.target.value }))}>
                  {ID_TYPES.map(t => <option key={t}>{t.replace('_', ' ')}</option>)}
                </Select>
              </Field>
            </Col>
          </Row>
          <Row>
            <Col><Field label="ID Number"><Input value={form.idNumber} onChange={e => setForm(p => ({ ...p, idNumber: e.target.value }))} /></Field></Col>
          </Row>
          <Field label="Address">
            <Input value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} />
          </Field>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <Btn type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save Changes' : 'Register Guest'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  )
}
