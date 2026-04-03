export function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--mid)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </label>
      {children}
      {error && <div style={{ fontSize: '0.75rem', color: '#E07070', marginTop: 4 }}>{error}</div>}
    </div>
  )
}

const inputStyle = {
  width: '100%',
  background: 'var(--dark-3)',
  border: '1px solid var(--dark-5)',
  borderRadius: 'var(--radius)',
  color: 'var(--light)',
  padding: '9px 12px',
  outline: 'none',
  transition: 'border-color 0.15s',
}

export function Input({ ...props }) {
  return (
    <input
      {...props}
      style={inputStyle}
      onFocus={e => e.target.style.borderColor = 'var(--gold)'}
      onBlur={e => e.target.style.borderColor = 'var(--dark-5)'}
    />
  )
}

export function Select({ children, ...props }) {
  return (
    <select
      {...props}
      style={{ ...inputStyle, cursor: 'pointer' }}
      onFocus={e => e.target.style.borderColor = 'var(--gold)'}
      onBlur={e => e.target.style.borderColor = 'var(--dark-5)'}
    >
      {children}
    </select>
  )
}

export function Textarea({ ...props }) {
  return (
    <textarea
      {...props}
      rows={3}
      style={{ ...inputStyle, resize: 'vertical' }}
      onFocus={e => e.target.style.borderColor = 'var(--gold)'}
      onBlur={e => e.target.style.borderColor = 'var(--dark-5)'}
    />
  )
}

export function Btn({ children, variant = 'primary', small, ...props }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: small ? '6px 14px' : '9px 20px',
    borderRadius: 'var(--radius)',
    fontSize: small ? '0.8rem' : '0.88rem',
    fontWeight: 500,
    border: 'none',
    transition: 'var(--transition)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  }
  const variants = {
    primary: { background: 'var(--gold)', color: 'var(--dark)' },
    secondary: { background: 'var(--dark-4)', color: 'var(--light)', border: '1px solid var(--dark-5)' },
    danger: { background: 'rgba(139,58,58,0.25)', color: '#E07070', border: '1px solid rgba(139,58,58,0.4)' },
    ghost: { background: 'transparent', color: 'var(--mid)', border: '1px solid var(--dark-5)' },
  }
  return (
    <button {...props} style={{ ...base, ...variants[variant], ...props.style }}>
      {children}
    </button>
  )
}

export function Row({ children, gap = 16 }) {
  return <div style={{ display: 'flex', gap, flexWrap: 'wrap' }}>{children}</div>
}

export function Col({ children, flex = 1 }) {
  return <div style={{ flex, minWidth: 180 }}>{children}</div>
}
