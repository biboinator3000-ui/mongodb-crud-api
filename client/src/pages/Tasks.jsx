import { useMemo, useState } from 'react'
import { api } from '../api.js'
import useFetch from '../hooks/useFetch.js'
import TaskItem from '../components/TaskItem.jsx'
import { PageHeader, Container, SearchInput, Loader, ErrorMessage, EmptyState, Button, inputClass } from '../components/ui.jsx'

const loadTasks = () => api('/tasks')
const loadProjects = () => api('/projects')

export default function Tasks() {
  const { data: tasks, setData: setTasks, loading, error, reload } = useFetch(loadTasks)
  const { data: projects } = useFetch(loadProjects)
  const [query, setQuery] = useState('')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [project, setProject] = useState('')
  const [formError, setFormError] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (tasks || []).filter((t) => !q || t.title.toLowerCase().includes(q) || t.project?.title.toLowerCase().includes(q))
  }, [tasks, query])

  const done = (tasks || []).filter((t) => t.completed).length

  async function add(e) {
    e.preventDefault()
    setFormError('')
    try {
      await api('/tasks', { method: 'POST', body: { title, priority, project: project || undefined } })
      setTitle('')
      reload()
    } catch (err) {
      setFormError(err.message)
    }
  }

  // PATCH — მხოლოდ completed ველის შეცვლა
  async function toggle(task) {
    setTasks((list) => list.map((t) => (t._id === task._id ? { ...t, completed: !t.completed } : t)))
    try {
      await api(`/tasks/${task._id}`, { method: 'PATCH', body: { completed: !task.completed } })
    } catch {
      reload()
    }
  }

  async function remove(task) {
    await api(`/tasks/${task._id}`, { method: 'DELETE' })
    setTasks((list) => list.filter((t) => t._id !== task._id))
  }

  return (
    <>
      <PageHeader title="დავალებები" subtitle="დაამატე, მონიშნე შესრულებულად ან წაშალე — ყველაფერი ინახება MongoDB-ში (/api/tasks).">
        <SearchInput value={query} onChange={setQuery} placeholder="დავალების ძებნა..." />
      </PageHeader>

      <Container className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <section className="order-2 space-y-3 lg:order-1">
          {tasks && (
            <p className="text-sm text-slate-500">
              შესრულებულია {done} / {tasks.length}
            </p>
          )}
          {loading && <Loader />}
          {error && <ErrorMessage message={error} onRetry={reload} />}
          {tasks && visible.length === 0 && <EmptyState text="დავალებები არ არის." />}
          <ul className="space-y-3">
            {visible.map((t) => (
              <TaskItem key={t._id} task={t} onToggle={toggle} onDelete={remove} />
            ))}
          </ul>
        </section>

        <aside className="order-1 lg:order-2">
          <form onSubmit={add} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-slate-900">ახალი დავალება</h2>
            <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="დავალების სახელი" required />
            <select className={inputClass} value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="პრიორიტეტი">
              <option value="low">დაბალი პრიორიტეტი</option>
              <option value="medium">საშუალო პრიორიტეტი</option>
              <option value="high">მაღალი პრიორიტეტი</option>
            </select>
            <select className={inputClass} value={project} onChange={(e) => setProject(e.target.value)} aria-label="პროექტი">
              <option value="">— პროექტის გარეშე —</option>
              {(projects || []).map((p) => (
                <option key={p._id} value={p._id}>{p.title}</option>
              ))}
            </select>
            {formError && <p className="text-sm text-red-600">{formError}</p>}
            <Button type="submit" className="w-full">დამატება</Button>
          </form>
        </aside>
      </Container>
    </>
  )
}
