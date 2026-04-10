import { Bell, Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Header({ title }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/employees?search=${encodeURIComponent(query.trim())}`)
      setQuery('')
    }
  }

  return (
    <header style={{
      height: 'var(--header-height)',
      background: '#fff',
      borderBottom: '1px solid var(--gray-200)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky', top: 0, zIndex: 50,
    }}>
      <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--gray-900)' }}>{title}</h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <form onSubmit={handleSearch} style={{ position: 'relative' }}>
          <Search size={15} style={{
            position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
            color: 'var(--gray-400)',
          }} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search employees..."
            style={{
              paddingLeft: 32, paddingRight: 14, height: 36,
              border: '1px solid var(--gray-200)',
              borderRadius: 8, fontSize: 13, width: 220,
              background: 'var(--gray-50)', color: 'var(--gray-800)',
              outline: 'none',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
          />
        </form>

        <button style={{
          width: 36, height: 36, borderRadius: 8,
          border: '1px solid var(--gray-200)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', background: 'var(--gray-50)',
        }}>
          <Bell size={16} color="var(--gray-500)" />
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--danger)', border: '1.5px solid #fff',
          }} />
        </button>
      </div>
    </header>
  )
}
