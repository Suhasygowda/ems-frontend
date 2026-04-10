import { useState, useEffect } from 'react'
import { Modal, Button, FormField, Input, Select } from './UI'
import { departmentApi } from '../services/api'

const emptyForm = {
  firstName: '', lastName: '', email: '', phone: '',
  jobTitle: '', salary: '', dateOfBirth: '', hireDate: '',
  status: 'ACTIVE', gender: '', address: '',
  departmentId: '', profileImage: '',
}

export default function EmployeeForm({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(emptyForm)
  const [departments, setDepartments] = useState([])
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    departmentApi.getAll().then(r => setDepartments(r.data))
  }, [])

  useEffect(() => {
    if (initialData) {
      setForm({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        jobTitle: initialData.jobTitle || '',
        salary: initialData.salary || '',
        dateOfBirth: initialData.dateOfBirth || '',
        hireDate: initialData.hireDate || '',
        status: initialData.status || 'ACTIVE',
        gender: initialData.gender || '',
        address: initialData.address || '',
        departmentId: initialData.departmentId || '',
        profileImage: initialData.profileImage || '',
      })
    } else {
      setForm(emptyForm)
    }
    setErrors({})
  }, [initialData, isOpen])

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.firstName.trim()) errs.firstName = 'Required'
    if (!form.lastName.trim()) errs.lastName = 'Required'
    if (!form.email.trim()) errs.email = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email'
    if (!form.jobTitle.trim()) errs.jobTitle = 'Required'
    if (form.salary && isNaN(Number(form.salary))) errs.salary = 'Must be a number'
    return errs
  }

  const handleSubmit = async () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) return setErrors(errs)
    setLoading(true)
    try {
      const payload = {
        ...form,
        salary: form.salary ? Number(form.salary) : null,
        departmentId: form.departmentId ? Number(form.departmentId) : null,
        dateOfBirth: form.dateOfBirth || null,
        hireDate: form.hireDate || null,
        gender: form.gender || null,
      }
      await onSubmit(payload)
      onClose()
    } catch {
    } finally {
      setLoading(false)
    }
  }

  const labelStyle = { fontSize: 12.5, fontWeight: 600, color: 'var(--gray-700)', display: 'block', marginBottom: 5 }
  const sectionTitle = (t) => (
    <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 16, marginBottom: 12 }}>{t}</p>
  )

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Employee' : 'Add New Employee'} width={680}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {sectionTitle('Personal Information')}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
          <FormField label="First Name" required error={errors.firstName}>
            <Input value={form.firstName} onChange={set('firstName')} placeholder="John" />
          </FormField>
          <FormField label="Last Name" required error={errors.lastName}>
            <Input value={form.lastName} onChange={set('lastName')} placeholder="Doe" />
          </FormField>
          <FormField label="Email" required error={errors.email}>
            <Input type="email" value={form.email} onChange={set('email')} placeholder="john@company.com" />
          </FormField>
          <FormField label="Phone" error={errors.phone}>
            <Input value={form.phone} onChange={set('phone')} placeholder="+1 555-0000" />
          </FormField>
          <FormField label="Date of Birth">
            <Input type="date" value={form.dateOfBirth} onChange={set('dateOfBirth')} />
          </FormField>
          <FormField label="Gender">
            <Select value={form.gender} onChange={set('gender')}>
              <option value="">Select gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </Select>
          </FormField>
        </div>

        {sectionTitle('Employment Details')}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
          <FormField label="Job Title" required error={errors.jobTitle}>
            <Input value={form.jobTitle} onChange={set('jobTitle')} placeholder="Software Engineer" />
          </FormField>
          <FormField label="Department">
            <Select value={form.departmentId} onChange={set('departmentId')}>
              <option value="">Select department</option>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </Select>
          </FormField>
          <FormField label="Salary (₹)" error={errors.salary}>
            <Input type="number" value={form.salary} onChange={set('salary')} placeholder="50000" min="0" />
          </FormField>
          <FormField label="Hire Date">
            <Input type="date" value={form.hireDate} onChange={set('hireDate')} />
          </FormField>
          <FormField label="Status">
            <Select value={form.status} onChange={set('status')}>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="ON_LEAVE">On Leave</option>
              <option value="TERMINATED">Terminated</option>
            </Select>
          </FormField>
          <FormField label="Profile Image URL">
            <Input value={form.profileImage} onChange={set('profileImage')} placeholder="https://..." />
          </FormField>
        </div>

        {sectionTitle('Address')}
        <FormField label="Address">
          <textarea
            value={form.address} onChange={set('address')}
            placeholder="Full address..."
            rows={2}
            style={{
              width: '100%', padding: '8px 12px', borderRadius: 8,
              border: '1px solid var(--gray-200)', fontSize: 13.5,
              color: 'var(--gray-800)', resize: 'vertical', outline: 'none',
              fontFamily: 'inherit',
            }}
            onFocus={e => { e.target.style.borderColor = 'var(--primary)' }}
            onBlur={e => { e.target.style.borderColor = 'var(--gray-200)' }}
          />
        </FormField>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--gray-100)' }}>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Employee' : 'Add Employee'}
        </Button>
      </div>
    </Modal>
  )
}
