import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}. ყველა უფლება დაცულია.</p>
        <div className="flex gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-brand-600">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-brand-600">
            ელ-ფოსტა
          </a>
        </div>
      </div>
    </footer>
  )
}
