import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, Search, Filter, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import Layout from '../components/Layout'
import EmployeeForm from '../components/EmployeeForm'
import { Button, StatusBadge, ConfirmDialog, Spinner, Select } from '../components/UI'
import { employeeApi, departmentApi } from '../services/api'

function Avatar({ emp }) {
  const initials = `${emp.firstName?.[0] || ''}${emp.lastName?.[0] || ''}`.toUpperCase()
  const colors = ['#4f46e5','#10b981','#f59e0b','#ef4444','#3b82f6','#8b5cf6','#ec4899']
  const bg = colors[(emp.firstName?.charCodeAt(0) || 0) % colors.length]
  return emp.profileImage
    ? <img src={emp.profileImage} alt="" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gray-200)' }} />
    : <div style={{ width: 36, height: 36, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{initials}</div>
}

export default function Employees() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(0)
  const [totalElements, setTotalElements] = useState(0)
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [filterDept, setFilterDept] = useState('')
  const [filterStatus, setFilterStatus] = useState(searchParams.get('status') || '')
  const [selectedEmp, setSelectedEmp] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [viewEmp, setViewEmp] = useState(null)
  const pageSize = 10

  const fetchEmployees = useCallback(() => {
    setLoading(true)
    const params = { page, size: pageSize, sortBy: 'firstName' }
    if (search) params.search = search
    if (filterDept) params.departmentId = filterDept
    if (filterStatus) params.status = filterStatus

    const req = (search || filterDept || filterStatus) ? employeeApi.search(params) : employeeApi.getAll({ ...params, sortBy: 'firstName' })
    req.then(r => {
      setEmployees(r.data.content)
      setTotalPages(r.data.totalPages)
      setTotalElements(r.data.totalElements)
    }).finally(() => setLoading(false))
  }, [page, search, filterDept, filterStatus])

  useEffect(() => { fetchEmployees() }, [fetchEmployees])
  useEffect(() => { departmentApi.getAll().then(r => setDepartments(r.data)) }, [])

  const handleSubmit = async (data) => {
    if (selectedEmp) {
      await employeeApi.update(selectedEmp.id, data)
      toast.success('Employee updated!')
    } else {
      await employeeApi.create(data)
      toast.success('Employee added!')
    }
    fetchEmployees()
  }

  const handleDelete = async () => {
    await employeeApi.delete(deleteTarget.id)
    toast.success('Employee deleted')
    setDeleteTarget(null)
    fetchEmployees()
  }

  const thStyle = { padding: '11px 16px', textAlign: 'left', fontSize: 11.5, fontWeight: 600, color: 'var(--gray-500)', letterSpacing: '0.04em', whiteSpace: 'nowrap' }
  const tdStyle = { padding: '13px 16px', fontSize: 13.5, color: 'var(--gray-700)', verticalAlign: 'middle' }

  return (
    <Layout title="Employees">
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
          <input
            value={search} onChange={e => { setSearch(e.target.value); setPage(0) }}
            placeholder="Search by name, email, title..."
            style={{
              width: '100%', height: 38, paddingLeft: 32, paddingRight: 12,
              border: '1px solid var(--gray-200)', borderRadius: 8, fontSize: 13.5,
              background: '#fff', outline: 'none', color: 'var(--gray-800)',
            }}
          />
        </div>
        <Select value={filterDept} onChange={e => { setFilterDept(e.target.value); setPage(0) }} style={{ width: 160 }}>
          <option value="">All Departments</option>
          {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </Select>
        <Select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(0) }} style={{ width: 140 }}>
          <option value="">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="ON_LEAVE">On Leave</option>
          <option value="TERMINATED">Terminated</option>
        </Select>
        <Button onClick={() => { setSelectedEmp(null); setShowForm(true) }}>
          <Plus size={15} /> Add Employee
        </Button>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--gray-200)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--gray-700)' }}>All Employees</p>
          <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>{totalElements} total</p>
        </div>

        {loading ? <Spinner /> : employees.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <p style={{ fontSize: 15, color: 'var(--gray-400)', fontWeight: 500 }}>No employees found</p>
            <p style={{ fontSize: 13, color: 'var(--gray-300)', marginTop: 4 }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--gray-50)' }}>
                  <th style={thStyle}>Employee</th>
                  <th style={thStyle}>Job Title</th>
                  <th style={thStyle}>Department</th>
                  <th style={thStyle}>Salary</th>
                  <th style={thStyle}>Hire Date</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, i) => (
                  <tr key={emp.id} style={{ borderTop: '1px solid var(--gray-100)', background: i % 2 === 0 ? '#fff' : 'var(--gray-50)' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f0f4ff'}
                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? '#fff' : 'var(--gray-50)'}>
                    <td style={tdStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar emp={emp} />
                        <div>
                          <p style={{ fontWeight: 600, color: 'var(--gray-900)', fontSize: 13.5 }}>{emp.firstName} {emp.lastName}</p>
                          <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td style={tdStyle}>{emp.jobTitle}</td>
                    <td style={tdStyle}>
                      {emp.departmentName
                        ? <span style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '2px 9px', borderRadius: 12, fontSize: 12, fontWeight: 500 }}>{emp.departmentName}</span>
                        : <span style={{ color: 'var(--gray-300)' }}>—</span>}
                    </td>
                    <td style={tdStyle}>
                      {emp.salary ? `₹${Number(emp.salary).toLocaleString('en-IN')}` : <span style={{ color: 'var(--gray-300)' }}>—</span>}
                    </td>
                    <td style={tdStyle}>{emp.hireDate || <span style={{ color: 'var(--gray-300)' }}>—</span>}</td>
                    <td style={tdStyle}><StatusBadge status={emp.status} /></td>
                    <td style={tdStyle}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => setViewEmp(emp)} title="View" style={{ width: 30, height: 30, borderRadius: 6, border: '1px solid var(--gray-200)', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Eye size={14} color="var(--gray-500)" />
                        </button>
                        <button onClick={() => { setSelectedEmp(emp); setShowForm(true) }} title="Edit" style={{ width: 30, height: 30, borderRadius: 6, border: '1px solid var(--gray-200)', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Pencil size={14} color="var(--primary)" />
                        </button>
                        <button onClick={() => setDeleteTarget(emp)} title="Delete" style={{ width: 30, height: 30, borderRadius: 6, border: '1px solid #fee2e2', background: '#fff8f8', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Trash2 size={14} color="var(--danger)" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ padding: '12px 20px', borderTop: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <p style={{ fontSize: 12.5, color: 'var(--gray-400)' }}>
              Page {page + 1} of {totalPages}
            </p>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
                style={{ width: 32, height: 32, borderRadius: 6, border: '1px solid var(--gray-200)', background: '#fff', cursor: page === 0 ? 'not-allowed' : 'pointer', opacity: page === 0 ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ChevronLeft size={15} />
              </button>
              {[...Array(Math.min(5, totalPages))].map((_, i) => {
                const p = Math.max(0, Math.min(page - 2, totalPages - 5)) + i
                return (
                  <button key={p} onClick={() => setPage(p)}
                    style={{ width: 32, height: 32, borderRadius: 6, border: `1px solid ${p === page ? 'var(--primary)' : 'var(--gray-200)'}`, background: p === page ? 'var(--primary)' : '#fff', color: p === page ? '#fff' : 'var(--gray-600)', fontWeight: p === page ? 600 : 400, cursor: 'pointer', fontSize: 13 }}>
                    {p + 1}
                  </button>
                )
              })}
              <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page === totalPages - 1}
                style={{ width: 32, height: 32, borderRadius: 6, border: '1px solid var(--gray-200)', background: '#fff', cursor: page === totalPages - 1 ? 'not-allowed' : 'pointer', opacity: page === totalPages - 1 ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Employee Form */}
      <EmployeeForm isOpen={showForm} onClose={() => setShowForm(false)} onSubmit={handleSubmit} initialData={selectedEmp} />

      {/* View Modal */}
      {viewEmp && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}
          onClick={e => e.target === e.currentTarget && setViewEmp(null)}>
          <div style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 520, maxHeight: '90vh', overflow: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.18)', animation: 'fadeIn 0.18s ease' }}>
            <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #7c3aed 100%)', borderRadius: '16px 16px 0 0', padding: '28px 24px 36px', textAlign: 'center' }}>
              <Avatar emp={viewEmp} />
              <p style={{ fontWeight: 700, fontSize: 19, color: '#fff', marginTop: 10 }}>{viewEmp.firstName} {viewEmp.lastName}</p>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>{viewEmp.jobTitle}</p>
            </div>
            <div style={{ padding: '24px' }}>
              {[
                ['Email', viewEmp.email],
                ['Phone', viewEmp.phone],
                ['Department', viewEmp.departmentName],
                ['Salary', viewEmp.salary ? `₹${Number(viewEmp.salary).toLocaleString('en-IN')}` : null],
                ['Hire Date', viewEmp.hireDate],
                ['Status', viewEmp.status],
                ['Gender', viewEmp.gender],
                ['Address', viewEmp.address],
              ].filter(([, v]) => v).map(([label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-100)', fontSize: 13.5 }}>
                  <span style={{ color: 'var(--gray-500)', fontWeight: 500 }}>{label}</span>
                  <span style={{ fontWeight: 500, color: 'var(--gray-800)', textAlign: 'right', maxWidth: '60%' }}>{val}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                <Button variant="ghost" onClick={() => setViewEmp(null)} style={{ flex: 1 }}>Close</Button>
                <Button onClick={() => { setSelectedEmp(viewEmp); setShowForm(true); setViewEmp(null) }} style={{ flex: 1 }}>
                  <Pencil size={14} /> Edit
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Employee"
        message={`Are you sure you want to delete ${deleteTarget?.firstName} ${deleteTarget?.lastName}? This action cannot be undone.`}
      />
    </Layout>
  )
}
