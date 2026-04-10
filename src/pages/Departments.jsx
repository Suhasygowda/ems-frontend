import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Building2, MapPin, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import Layout from '../components/Layout'
import { Button, Modal, FormField, Input, ConfirmDialog, Spinner } from '../components/UI'
import { departmentApi } from '../services/api'

function DeptForm({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState({ name: '', description: '', location: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setForm(initialData
      ? { name: initialData.name || '', description: initialData.description || '', location: initialData.location || '' }
      : { name: '', description: '', location: '' }
    )
    setErrors({})
  }, [initialData, isOpen])

  const handleSubmit = async () => {
    if (!form.name.trim()) return setErrors({ name: 'Name is required' })
    setLoading(true)
    try { await onSubmit(form); onClose() }
    catch {} finally { setLoading(false) }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Department' : 'Add Department'} width={480}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <FormField label="Department Name" required error={errors.name}>
          <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g., Engineering" />
        </FormField>
        <FormField label="Location">
          <Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="e.g., Bengaluru, India" />
        </FormField>
        <FormField label="Description">
          <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder="Brief description..."
            rows={3}
            style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '1px solid var(--gray-200)', fontSize: 13.5, fontFamily: 'inherit', resize: 'vertical', outline: 'none' }}
            onFocus={e => e.target.style.borderColor = 'var(--primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
          />
        </FormField>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--gray-100)' }}>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update' : 'Add Department'}
        </Button>
      </div>
    </Modal>
  )
}

const DEPT_COLORS = ['#4f46e5','#10b981','#f59e0b','#ef4444','#3b82f6','#8b5cf6','#ec4899','#14b8a6']

export default function Departments() {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selected, setSelected] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const fetchDepts = () => {
    setLoading(true)
    departmentApi.getAll().then(r => setDepartments(r.data)).finally(() => setLoading(false))
  }

  useEffect(() => { fetchDepts() }, [])

  const handleSubmit = async (data) => {
    if (selected) {
      await departmentApi.update(selected.id, data)
      toast.success('Department updated!')
    } else {
      await departmentApi.create(data)
      toast.success('Department created!')
    }
    fetchDepts()
  }

  const handleDelete = async () => {
    try {
      await departmentApi.delete(deleteTarget.id)
      toast.success('Department deleted')
      setDeleteTarget(null)
      fetchDepts()
    } catch {}
  }

  return (
    <Layout title="Departments">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
        <Button onClick={() => { setSelected(null); setShowForm(true) }}>
          <Plus size={15} /> Add Department
        </Button>
      </div>

      {loading ? <Spinner /> : departments.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 80, background: '#fff', borderRadius: 14, border: '1px solid var(--gray-200)' }}>
          <Building2 size={40} color="var(--gray-300)" style={{ marginBottom: 12 }} />
          <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--gray-400)' }}>No departments yet</p>
          <p style={{ fontSize: 13, color: 'var(--gray-300)', marginTop: 4 }}>Create your first department to get started</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {departments.map((dept, i) => {
            const color = DEPT_COLORS[i % DEPT_COLORS.length]
            return (
              <div key={dept.id} style={{
                background: '#fff', borderRadius: 14, border: '1px solid var(--gray-200)',
                overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
                transition: 'box-shadow 0.15s',
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}>
                {/* Color bar */}
                <div style={{ height: 5, background: color }} />
                <div style={{ padding: '20px 22px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Building2 size={22} color={color} />
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: 15.5, color: 'var(--gray-900)' }}>{dept.name}</p>
                        {dept.location && (
                          <p style={{ fontSize: 12, color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}>
                            <MapPin size={11} /> {dept.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 5 }}>
                      <button onClick={() => { setSelected(dept); setShowForm(true) }}
                        style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid var(--gray-200)', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Pencil size={13} color="var(--primary)" />
                      </button>
                      <button onClick={() => setDeleteTarget(dept)}
                        style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #fee2e2', background: '#fff8f8', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Trash2 size={13} color="var(--danger)" />
                      </button>
                    </div>
                  </div>

                  {dept.description && (
                    <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.5, marginBottom: 14 }}>{dept.description}</p>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingTop: 12, borderTop: '1px solid var(--gray-100)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 6, background: 'var(--gray-100)' }}>
                      <Users size={13} color="var(--gray-500)" />
                    </div>
                    <span style={{ fontSize: 13, color: 'var(--gray-600)', fontWeight: 500 }}>
                      {dept.employeeCount} {dept.employeeCount === 1 ? 'employee' : 'employees'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <DeptForm isOpen={showForm} onClose={() => setShowForm(false)} onSubmit={handleSubmit} initialData={selected} />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Department"
        message={deleteTarget?.employeeCount > 0
          ? `Cannot delete "${deleteTarget?.name}" — it has ${deleteTarget?.employeeCount} employees. Reassign them first.`
          : `Delete "${deleteTarget?.name}"? This cannot be undone.`}
      />
    </Layout>
  )
}
