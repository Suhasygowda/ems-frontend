import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, Building2, Settings,
  ChevronRight, Activity
} from 'lucide-react'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/employees', icon: Users, label: 'Employees' },
  { to: '/departments', icon: Building2, label: 'Departments' },
]

export default function Sidebar() {
  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      minHeight: '100vh',
      background: '#fff',
      borderRight: '1px solid var(--gray-200)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      top: 0, left: 0, bottom: 0,
      zIndex: 100,
      boxShadow: 'var(--shadow-md)',
    }}>
      {/* Logo */}
      <div style={{
        padding: '24px 20px 20px',
        borderBottom: '1px solid var(--gray-100)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, var(--primary) 0%, #7c3aed 100%)',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Activity size={18} color="#fff" />
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: 15, color: 'var(--gray-900)', lineHeight: 1.2 }}>EMS Pro</p>
          <p style={{ fontSize: 11, color: 'var(--gray-400)', letterSpacing: '0.03em' }}>Management System</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px' }}>
        <p style={{ fontSize: 10, fontWeight: 600, color: 'var(--gray-400)', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '0 8px', marginBottom: 8 }}>
          Main Menu
        </p>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 12px', borderRadius: 8, marginBottom: 2,
            fontWeight: isActive ? 600 : 400,
            fontSize: 13.5,
            color: isActive ? 'var(--primary)' : 'var(--gray-600)',
            background: isActive ? 'var(--primary-light)' : 'transparent',
            transition: 'all 0.15s',
          })}>
            <Icon size={17} />
            <span style={{ flex: 1 }}>{label}</span>
            {window.location.pathname === to && <ChevronRight size={14} />}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div style={{
        padding: '16px',
        borderTop: '1px solid var(--gray-100)',
        background: 'var(--gray-50)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: '#fff',
          }}>A</div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-800)' }}>Admin</p>
            <p style={{ fontSize: 11, color: 'var(--gray-400)' }}>Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
