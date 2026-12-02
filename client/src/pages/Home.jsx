import { Link } from 'react-router'
import { profile, skills } from '../data/profile.js'
import { api } from '../api.js'
import useFetch from '../hooks/useFetch.js'
import ProjectCard from '../components/ProjectCard.jsx'
import SkillCard from '../components/SkillCard.jsx'
import { Container, Loader, ErrorMessage, EmptyState } from '../components/ui.jsx'

const loadProjects = () => api('/projects')

export default function Home() {
  const { data: projects, loading, error, reload } = useFetch(loadProjects)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-fuchsia-600/30 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div>
            <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-sm text-brand-100">👋 გამარჯობა, მე ვარ</p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-xl font-semibold text-brand-100 sm:text-2xl">{profile.role}</p>
            <p className="mt-5 max-w-xl text-slate-300">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="rounded-xl bg-brand-600 px-5 py-3 font-semibold shadow-lg shadow-brand-600/30 hover:bg-brand-500">
                ნახე პროექტები
              </Link>
              <Link to="/contact" className="rounded-xl border border-white/20 px-5 py-3 font-semibold hover:bg-white/10">
                დამიკავშირდი
              </Link>
            </div>
          </div>
          <div className="mx-auto hidden aspect-square w-full max-w-xs place-items-center rounded-[2rem] border border-white/10 bg-white/5 text-8xl font-black text-white/90 shadow-2xl md:grid">
            {profile.name.charAt(0)}
          </div>
        </div>
      </section>

      {/* ჩემ შესახებ */}
      <Container>
        <section aria-labelledby="about" className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 id="about" className="text-2xl font-bold text-slate-900">ჩემ შესახებ</h2>
            <p className="mt-1 text-sm text-slate-500">📍 {profile.location}</p>
          </div>
          <p className="text-slate-600 md:col-span-2">
            ვარ Full Stack დეველოპმენტის კურსის სტუდენტი. ამ საიტზე თავმოყრილია კურსის განმავლობაში ნასწავლი ყველაფერი:
            სემანტიკური HTML, Tailwind CSS, რესპონსიული დიზაინი, JavaScript და API-ები, React კომპონენტები და
            routing, ასევე საკუთარი ბექენდი Express-ით და მონაცემთა ბაზა MongoDB-ში.
          </p>
        </section>
      </Container>

      {/* უნარები */}
      <section className="bg-white">
        <Container>
          <h2 className="mb-6 text-2xl font-bold text-slate-900">უნარები</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <SkillCard key={s.name} skill={s} />
            ))}
          </div>
        </Container>
      </section>

      {/* ბოლო პროექტები (MongoDB-დან) */}
      <Container>
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-900">ბოლო პროექტები</h2>
          <Link to="/projects" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
            ყველა →
          </Link>
        </div>
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {projects && projects.length === 0 && <EmptyState text="პროექტები ჯერ არ არის დამატებული." />}
        {projects && projects.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
