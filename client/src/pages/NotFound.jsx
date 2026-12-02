import { Link } from 'react-router'
import { Container } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-6xl font-black text-brand-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">გვერდი ვერ მოიძებნა</h1>
      <Link to="/" className="mt-6 inline-block font-semibold text-brand-600 hover:text-brand-700">
        ← მთავარზე დაბრუნება
      </Link>
    </Container>
  )
}
