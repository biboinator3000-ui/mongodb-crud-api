import { useMemo, useState } from 'react'
import { jsonph } from '../api.js'
import useFetch from '../hooks/useFetch.js'
import PostCard from '../components/PostCard.jsx'
import { PageHeader, Container, SearchInput, Loader, ErrorMessage, EmptyState, Button, Field, inputClass } from '../components/ui.jsx'

const loadPosts = () => jsonph('/posts?_limit=12')

// ბლოგი — jsonplaceholder: GET /posts, GET /posts/:id/comments, POST /posts
export default function Blog() {
  const { data: posts, setData: setPosts, loading, error, reload } = useFetch(loadPosts)
  const [query, setQuery] = useState('')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (posts || []).filter((p) => !q || p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q))
  }, [posts, query])

  async function publish(e) {
    e.preventDefault()
    setSending(true)
    setNotice('')
    try {
      const created = await jsonph('/posts', { method: 'POST', body: { title, body, userId: 1 } })
      // jsonplaceholder ყოველთვის id 101-ს აბრუნებს, ამიტომ უნიკალურ key-ს ვქმნით
      setPosts((list) => [{ ...created, id: `new-${Date.now()}`, isNew: true }, ...list])
      setTitle('')
      setBody('')
      setNotice(`პოსტი გაიგზავნა (POST /posts → id ${created.id})`)
    } catch (err) {
      setNotice(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHeader title="ბლოგი" subtitle="პოსტები და კომენტარები jsonplaceholder API-დან. ახალი პოსტი იგზავნება POST მეთოდით.">
        <SearchInput value={query} onChange={setQuery} placeholder="პოსტის ძებნა..." />
      </PageHeader>

      <Container className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <section className="order-2 lg:order-1">
          {loading && <Loader />}
          {error && <ErrorMessage message={error} onRetry={reload} />}
          {posts && visible.length === 0 && <EmptyState text="ვერაფერი მოიძებნა." />}
          <div className="grid gap-5 md:grid-cols-2">
            {visible.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>

        <aside className="order-1 lg:order-2">
          <form onSubmit={publish} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-slate-900">ახალი პოსტი</h2>
            <Field label="სათაური">
              <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required />
            </Field>
            <Field label="ტექსტი">
              <textarea className={`${inputClass} min-h-28`} value={body} onChange={(e) => setBody(e.target.value)} required />
            </Field>
            {notice && <p className="text-sm text-emerald-700">{notice}</p>}
            <Button type="submit" className="w-full" disabled={sending}>
              {sending ? 'იგზავნება...' : 'გამოქვეყნება'}
            </Button>
          </form>
        </aside>
      </Container>
    </>
  )
}
