import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout({ children, title }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: 'var(--sidebar-width)', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Header title={title} />
        <main style={{ flex: 1, padding: '28px', background: 'var(--gray-50)' }}>
          {children}
        </main>
      </div>
    </div>
  )
}
