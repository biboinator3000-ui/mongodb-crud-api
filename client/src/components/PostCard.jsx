import { useState } from 'react'
import { jsonph } from '../api.js'
import { Badge } from './ui.jsx'

export default function PostCard({ post }) {
  const [comments, setComments] = useState(null)
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function toggleComments() {
    setOpen((v) => !v)
    if (comments || post.isNew) return
    setLoading(true)
    try {
      setComments(await jsonph(`/posts/${post.id}/comments`))
    } finally {
      setLoading(false)
    }
  }

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {post.isNew && <div className="mb-2"><Badge color="green">ახალი</Badge></div>}
      <h3 className="mb-2 font-bold text-slate-900 first-letter:uppercase">{post.title}</h3>
      <p className="mb-4 text-sm text-slate-600 first-letter:uppercase">{post.body}</p>
      {!post.isNew && (
        <button onClick={toggleComments} className="mt-auto self-start text-sm font-semibold text-brand-600 hover:text-brand-700" aria-expanded={open}>
          💬 {open ? 'კომენტარების დამალვა' : 'კომენტარები'}
        </button>
      )}
      {open && (
        <ul className="mt-3 space-y-2 border-t border-slate-100 pt-3">
          {loading && <li className="text-sm text-slate-500">იტვირთება...</li>}
          {comments?.map((c) => (
            <li key={c.id} className="rounded-xl bg-slate-50 p-3 text-sm">
              <p className="font-semibold text-slate-800">{c.email.toLowerCase()}</p>
              <p className="text-slate-600">{c.body}</p>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
