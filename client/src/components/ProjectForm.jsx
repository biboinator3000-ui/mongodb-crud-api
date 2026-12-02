import { useState } from 'react'
import { Button, Field, inputClass } from './ui.jsx'

const empty = { title: '', description: '', status: 'planned', technologies: '', owner: '' }

// ერთი ფორმა დამატებისთვისაც (POST) და რედაქტირებისთვისაც (PUT)
export default function ProjectForm({ initial, users = [], onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    initial
      ? {
          title: initial.title,
          description: initial.description || '',
          status: initial.status,
          technologies: (initial.technologies || []).join(', '),
          owner: initial.owner?._id || initial.owner || '',
        }
      : empty,
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSubmit({
        title: form.title,
        description: form.description,
        status: form.status,
        technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
        owner: form.owner || undefined,
      })
      if (!initial) setForm(empty)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2">
      <h2 className="text-lg font-bold text-slate-900 sm:col-span-2">{initial ? 'პროექტის რედაქტირება' : 'ახალი პროექტი'}</h2>
      <Field label="სახელი *">
        <input className={inputClass} value={form.title} onChange={set('title')} required placeholder="მაგ. პორტფოლიო საიტი" />
      </Field>
      <Field label="სტატუსი">
        <select className={inputClass} value={form.status} onChange={set('status')}>
          <option value="planned">დაგეგმილი</option>
          <option value="active">მიმდინარე</option>
          <option value="completed">დასრულებული</option>
        </select>
      </Field>
      <Field label="აღწერა">
        <input className={inputClass} value={form.description} onChange={set('description')} placeholder="მოკლე აღწერა" />
      </Field>
      <Field label="ავტორი">
        <select className={inputClass} value={form.owner} onChange={set('owner')}>
          <option value="">— არ არის —</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.firstName} {u.lastName}
            </option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="ტექნოლოგიები (მძიმით გამოყოფილი)">
          <input className={inputClass} value={form.technologies} onChange={set('technologies')} placeholder="react, node, mongodb" />
        </Field>
      </div>
      {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" disabled={saving}>{saving ? 'ინახება...' : initial ? 'შენახვა' : 'დამატება'}</Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            გაუქმება
          </Button>
        )}
      </div>
    </form>
  )
}
