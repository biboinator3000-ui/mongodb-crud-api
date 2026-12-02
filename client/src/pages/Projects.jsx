import { useMemo, useState } from 'react'
import { api } from '../api.js'
import useFetch from '../hooks/useFetch.js'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectForm from '../components/ProjectForm.jsx'
import { PageHeader, Container, SearchInput, Loader, ErrorMessage, EmptyState, Button } from '../components/ui.jsx'

const loadProjects = () => api('/projects')
const loadUsers = () => api('/users')

const filters = [
  { value: 'all', label: 'ყველა' },
  { value: 'planned', label: 'დაგეგმილი' },
  { value: 'active', label: 'მიმდინარე' },
  { value: 'completed', label: 'დასრულებული' },
]

export default function Projects() {
  const { data: projects, loading, error, reload } = useFetch(loadProjects)
  const { data: users } = useFetch(loadUsers)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (projects || []).filter(
      (p) =>
        (status === 'all' || p.status === status) &&
        (!q ||
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.technologies?.some((t) => t.toLowerCase().includes(q))),
    )
  }, [projects, query, status])

  async function create(body) {
    await api('/projects', { method: 'POST', body })
    setShowForm(false)
    reload()
  }

  async function update(body) {
    await api(`/projects/${editing._id}`, { method: 'PUT', body })
    setEditing(null)
    reload()
  }

  async function remove(project) {
    if (!window.confirm(`წავშალო „${project.title}“?`)) return
    await api(`/projects/${project._id}`, { method: 'DELETE' })
    reload()
  }

  return (
    <>
      <PageHeader title="პროექტები" subtitle="მონაცემები ინახება MongoDB-ში და მოდის ჩემი Express API-დან (/api/projects).">
        <SearchInput value={query} onChange={setQuery} placeholder="პროექტის ძებნა..." />
      </PageHeader>

      <Container className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="სტატუსის ფილტრი">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setStatus(f.value)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                  status === f.value ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          {!editing && (
            <Button onClick={() => setShowForm((v) => !v)}>{showForm ? 'დახურვა' : '+ ახალი პროექტი'}</Button>
          )}
        </div>

        {showForm && !editing && <ProjectForm users={users || []} onSubmit={create} onCancel={() => setShowForm(false)} />}
        {editing && (
          <ProjectForm key={editing._id} initial={editing} users={users || []} onSubmit={update} onCancel={() => setEditing(null)} />
        )}

        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {projects && visible.length === 0 && <EmptyState text="ვერაფერი მოიძებნა." />}
        {visible.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <ProjectCard
                key={p._id}
                project={p}
                actions={
                  <div className="flex gap-1">
                    <Button variant="ghost" className="px-2.5 py-1.5" onClick={() => { setShowForm(false); setEditing(p) }} aria-label="რედაქტირება">
                      ✏️
                    </Button>
                    <Button variant="ghost" className="px-2.5 py-1.5" onClick={() => remove(p)} aria-label="წაშლა">
                      🗑️
                    </Button>
                  </div>
                }
              />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
