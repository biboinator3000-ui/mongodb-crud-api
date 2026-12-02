import { useState } from 'react'
import { profile } from '../data/profile.js'
import { PageHeader, Container, Button, Field, inputClass } from '../components/ui.jsx'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function handleSubmit(e) {
    e.preventDefault()
    // ელ-ფოსტის კლიენტის გახსნა შევსებული წერილით
    const subject = encodeURIComponent(`შეტყობინება საიტიდან — ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <PageHeader title="კონტაქტი" subtitle="გაქვს იდეა ან შეკითხვა? მომწერე და გიპასუხებ." />
      <Container className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <address className="space-y-4 not-italic">
          {[
            { icon: '✉️', label: 'ელ-ფოსტა', value: profile.email, href: `mailto:${profile.email}` },
            { icon: '💻', label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
            { icon: '📍', label: 'მდებარეობა', value: profile.location },
          ].map((c) => (
            <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-xl">{c.icon}</span>
              <div className="min-w-0">
                <p className="text-sm text-slate-500">{c.label}</p>
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block truncate font-semibold text-slate-900 hover:text-brand-600">
                    {c.value}
                  </a>
                ) : (
                  <p className="font-semibold text-slate-900">{c.value}</p>
                )}
              </div>
            </div>
          ))}
        </address>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="სახელი">
              <input className={inputClass} value={form.name} onChange={set('name')} required />
            </Field>
            <Field label="ელ-ფოსტა">
              <input type="email" className={inputClass} value={form.email} onChange={set('email')} required />
            </Field>
          </div>
          <Field label="შეტყობინება">
            <textarea className={`${inputClass} min-h-36`} value={form.message} onChange={set('message')} required />
          </Field>
          {sent && <p className="text-sm text-emerald-700">გაიხსნა ელ-ფოსტის პროგრამა — დაასრულე გაგზავნა იქიდან.</p>}
          <Button type="submit">გაგზავნა</Button>
        </form>
      </Container>
    </>
  )
}
