import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Building2, UserCheck, UserX, Clock, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import Layout from '../components/Layout'
import { StatCard, Spinner } from '../components/UI'
import { employeeApi } from '../services/api'

const PIE_COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899']

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    employeeApi.getDashboardStats()
      .then(r => setStats(r.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Layout title="Dashboard"><Spinner /></Layout>
  if (!stats) return <Layout title="Dashboard"><p>Failed to load stats.</p></Layout>

  const deptBarData = Object.entries(stats.employeesByDepartment || {}).map(([name, count]) => ({ name, count }))
  const deptPieData = deptBarData.map((d, i) => ({ ...d, fill: PIE_COLORS[i % PIE_COLORS.length] }))

  return (
    <Layout title="Dashboard">
      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <div onClick={() => navigate('/employees')} style={{ cursor: 'pointer' }}>
          <StatCard label="Total Employees" value={stats.totalEmployees} icon={Users} color="#4f46e5" bgColor="#e0e7ff" />
        </div>
        <div onClick={() => navigate('/employees?status=ACTIVE')} style={{ cursor: 'pointer' }}>
          <StatCard label="Active" value={stats.activeEmployees} icon={UserCheck} color="#10b981" bgColor="#d1fae5" />
        </div>
        <div onClick={() => navigate('/employees?status=ON_LEAVE')} style={{ cursor: 'pointer' }}>
          <StatCard label="On Leave" value={stats.onLeave} icon={Clock} color="#f59e0b" bgColor="#fef3c7" />
        </div>
        <div onClick={() => navigate('/employees?status=INACTIVE')} style={{ cursor: 'pointer' }}>
          <StatCard label="Inactive" value={stats.inactiveEmployees} icon={UserX} color="#ef4444" bgColor="#fee2e2" />
        </div>
        <div onClick={() => navigate('/departments')} style={{ cursor: 'pointer' }}>
          <StatCard label="Departments" value={stats.totalDepartments} icon={Building2} color="#3b82f6" bgColor="#dbeafe" />
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        {/* Bar Chart */}
        <div style={{
          background: '#fff', borderRadius: 14, padding: '22px 24px',
          border: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-sm)',
        }}>
          <p style={{ fontWeight: 700, fontSize: 15, color: 'var(--gray-900)', marginBottom: 4 }}>Employees by Department</p>
          <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 20 }}>Headcount distribution</p>
          {deptBarData.length === 0
            ? <p style={{ textAlign: 'center', color: 'var(--gray-400)', padding: 40 }}>No data yet</p>
            : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deptBarData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} allowDecimals={false} />
                  <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13, border: '1px solid var(--gray-200)' }} />
                  <Bar dataKey="count" fill="#4f46e5" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
        </div>

        {/* Pie Chart */}
        <div style={{
          background: '#fff', borderRadius: 14, padding: '22px 24px',
          border: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-sm)',
        }}>
          <p style={{ fontWeight: 700, fontSize: 15, color: 'var(--gray-900)', marginBottom: 4 }}>Status Distribution</p>
          <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 20 }}>Employee status breakdown</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Active', value: stats.activeEmployees, fill: '#10b981' },
                  { name: 'Inactive', value: stats.inactiveEmployees, fill: '#9ca3af' },
                  { name: 'On Leave', value: stats.onLeave, fill: '#f59e0b' },
                ]}
                cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                paddingAngle={3} dataKey="value"
              >
                {[0,1,2].map(i => <Cell key={i} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
              <Legend iconType="circle" iconSize={9} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dept breakdown table */}
      {deptPieData.length > 0 && (
        <div style={{
          background: '#fff', borderRadius: 14, border: '1px solid var(--gray-200)',
          boxShadow: 'var(--shadow-sm)', overflow: 'hidden',
        }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--gray-100)' }}>
            <p style={{ fontWeight: 700, fontSize: 15, color: 'var(--gray-900)' }}>Department Overview</p>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--gray-50)' }}>
                {['Department', 'Employees', 'Share'].map(h => (
                  <th key={h} style={{ padding: '11px 24px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: 'var(--gray-500)', letterSpacing: '0.03em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deptPieData.map((d, i) => (
                <tr key={i} style={{ borderTop: '1px solid var(--gray-100)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--gray-50)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: d.fill, flexShrink: 0 }} />
                    <span style={{ fontSize: 13.5, fontWeight: 500 }}>{d.name}</span>
                  </td>
                  <td style={{ padding: '12px 24px', fontSize: 13.5 }}>{d.count}</td>
                  <td style={{ padding: '12px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 6, background: 'var(--gray-100)', borderRadius: 3, maxWidth: 120 }}>
                        <div style={{
                          width: `${stats.totalEmployees ? Math.round((d.count / stats.totalEmployees) * 100) : 0}%`,
                          height: '100%', background: d.fill, borderRadius: 3,
                        }} />
                      </div>
                      <span style={{ fontSize: 12, color: 'var(--gray-500)', minWidth: 30 }}>
                        {stats.totalEmployees ? Math.round((d.count / stats.totalEmployees) * 100) : 0}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  )
}
