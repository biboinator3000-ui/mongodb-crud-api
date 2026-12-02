import { useMemo, useState } from 'react'
import { jsonph } from '../api.js'
import useFetch from '../hooks/useFetch.js'
import UserCard from '../components/UserCard.jsx'
import { PageHeader, Container, SearchInput, Loader, ErrorMessage, EmptyState } from '../components/ui.jsx'

const loadUsers = () => jsonph('/users')

export default function Team() {
  const { data: users, loading, error, reload } = useFetch(loadUsers)
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (users || []).filter((u) =>
      [u.name, u.username, u.email, u.company?.name, u.address?.city].some((v) => v?.toLowerCase().includes(q)),
    )
  }, [users, query])

  return (
    <>
      <PageHeader title="თანამშრომლები" subtitle="სია მოდის jsonplaceholder.typicode.com/users მისამართიდან.">
        <SearchInput value={query} onChange={setQuery} placeholder="სახელი, კომპანია, ქალაქი..." />
      </PageHeader>
      <Container>
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {users && visible.length === 0 && <EmptyState text="ვერაფერი მოიძებნა." />}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((u) => (
            <UserCard key={u.id} user={u} />
          ))}
        </div>
      </Container>
    </>
  )
}
