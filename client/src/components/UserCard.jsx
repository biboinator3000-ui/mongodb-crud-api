// თანამშრომლის ქარდი (jsonplaceholder /users)
export default function UserCard({ user }) {
  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 font-bold text-white">
          {initials}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-bold text-slate-900">{user.name}</h3>
          <p className="truncate text-sm text-slate-500">@{user.username}</p>
        </div>
      </div>
      <dl className="space-y-1.5 text-sm text-slate-600">
        <div className="flex gap-2">
          <dt>✉️</dt>
          <dd className="truncate">
            <a href={`mailto:${user.email}`} className="hover:text-brand-600">{user.email.toLowerCase()}</a>
          </dd>
        </div>
        <div className="flex gap-2">
          <dt>📞</dt>
          <dd className="truncate">{user.phone}</dd>
        </div>
        <div className="flex gap-2">
          <dt>🏢</dt>
          <dd className="truncate">{user.company?.name}</dd>
        </div>
        <div className="flex gap-2">
          <dt>📍</dt>
          <dd className="truncate">{user.address?.city}</dd>
        </div>
      </dl>
    </article>
  )
}
