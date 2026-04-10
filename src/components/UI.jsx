import { X } from 'lucide-react'

// ── Status Badge ──────────────────────────────────────────────────────────────
const statusColors = {
  ACTIVE:     { bg: '#d1fae5', color: '#065f46', dot: '#10b981' },
  INACTIVE:   { bg: '#f3f4f6', color: '#374151', dot: '#9ca3af' },
  ON_LEAVE:   { bg: '#fef3c7', color: '#92400e', dot: '#f59e0b' },
  TERMINATED: { bg: '#fee2e2', color: '#991b1b', dot: '#ef4444' },
}

export function StatusBadge({ status }) {
  const c = statusColors[status] || statusColors.INACTIVE
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: c.bg, color: c.color,
      padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot, flexShrink: 0 }} />
      {status?.replace('_', ' ')}
    </span>
  )
}

// ── Button ─────────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, type = 'button', style: extStyle }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    borderRadius: 8, fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1, transition: 'all 0.15s', border: '1px solid transparent',
    fontSize: size === 'sm' ? 12 : 13.5,
    padding: size === 'sm' ? '5px 12px' : '8px 18px',
    lineHeight: 1.4,
  }
  const variants = {
    primary:  { background: 'var(--primary)', color: '#fff', borderColor: 'var(--primary)' },
    danger:   { background: 'var(--danger)', color: '#fff', borderColor: 'var(--danger)' },
    ghost:    { background: 'transparent', color: 'var(--gray-600)', borderColor: 'var(--gray-200)' },
    success:  { background: 'var(--success)', color: '#fff', borderColor: 'var(--success)' },
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      style={{ ...base, ...variants[variant], ...extStyle }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.filter = 'brightness(0.92)' }}
      onMouseLeave={e => { e.currentTarget.style.filter = 'none' }}>
      {children}
    </button>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({ isOpen, onClose, title, children, width = 600 }) {
  if (!isOpen) return null
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: 20,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: '#fff', borderRadius: 16, width: '100%', maxWidth: width,
        maxHeight: '90vh', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
        animation: 'fadeIn 0.18s ease',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 24px', borderBottom: '1px solid var(--gray-100)',
        }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--gray-900)' }}>{title}</h2>
          <button onClick={onClose} style={{
            width: 30, height: 30, borderRadius: 6, border: 'none',
            background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}><X size={15} color="var(--gray-500)" /></button>
        </div>
        <div style={{ overflowY: 'auto', padding: '20px 24px', flex: 1 }}>
          {children}
        </div>
      </div>
      <style>{`@keyframes fadeIn { from { opacity:0; transform:scale(0.96) } to { opacity:1; transform:scale(1) } }`}</style>
    </div>
  )
}

// ── Spinner ───────────────────────────────────────────────────────────────────
export function Spinner({ size = 32 }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 40 }}>
      <div style={{
        width: size, height: size,
        border: `3px solid var(--gray-200)`,
        borderTopColor: 'var(--primary)',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}

// ── StatCard ──────────────────────────────────────────────────────────────────
export function StatCard({ label, value, icon: Icon, color = 'var(--primary)', bgColor = '#e0e7ff' }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 14, padding: '20px 22px',
      border: '1px solid var(--gray-200)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div>
        <p style={{ fontSize: 12.5, color: 'var(--gray-500)', fontWeight: 500, marginBottom: 6 }}>{label}</p>
        <p style={{ fontSize: 28, fontWeight: 700, color: 'var(--gray-900)' }}>{value}</p>
      </div>
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={22} color={color} />
      </div>
    </div>
  )
}

// ── FormField ────────────────────────────────────────────────────────────────
export function FormField({ label, error, children, required }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--gray-700)' }}>
        {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
      </label>
      {children}
      {error && <p style={{ fontSize: 11.5, color: 'var(--danger)' }}>{error}</p>}
    </div>
  )
}

const inputStyle = {
  height: 38, padding: '0 12px', borderRadius: 8,
  border: '1px solid var(--gray-200)', fontSize: 13.5,
  color: 'var(--gray-800)', background: '#fff', outline: 'none', width: '100%',
}

export function Input(props) {
  return (
    <input {...props} style={{ ...inputStyle, ...props.style }}
      onFocus={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(79,70,229,0.1)' }}
      onBlur={e => { e.target.style.borderColor = 'var(--gray-200)'; e.target.style.boxShadow = 'none' }}
    />
  )
}

export function Select({ children, ...props }) {
  return (
    <select {...props} style={{ ...inputStyle, ...props.style, cursor: 'pointer' }}
      onFocus={e => { e.target.style.borderColor = 'var(--primary)' }}
      onBlur={e => { e.target.style.borderColor = 'var(--gray-200)' }}>
      {children}
    </select>
  )
}

// ── ConfirmDialog ────────────────────────────────────────────────────────────
export function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000,
    }}>
      <div style={{
        background: '#fff', borderRadius: 14, padding: 28, maxWidth: 400, width: '90%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
        animation: 'fadeIn 0.18s ease',
      }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--gray-900)', marginBottom: 10 }}>{title}</h3>
        <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 24, lineHeight: 1.6 }}>{message}</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Delete</Button>
        </div>
      </div>
    </div>
  )
}
