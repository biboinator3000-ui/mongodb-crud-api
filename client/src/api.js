// საკუთარი Express + MongoDB API (იგივე დომენზე, /api)
export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = data.errors?.join(', ') || data.message || `შეცდომა (${res.status})`
    throw new Error(msg)
  }
  return data
}

// გარე სატესტო API — https://jsonplaceholder.typicode.com
const JSONPH = 'https://jsonplaceholder.typicode.com'

export async function jsonph(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${JSONPH}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json; charset=UTF-8' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error(`შეცდომა (${res.status})`)
  return res.json()
}
