import { Badge } from './ui.jsx'

export const statusInfo = {
  planned: { label: 'დაგეგმილი', color: 'amber' },
  active: { label: 'მიმდინარე', color: 'blue' },
  completed: { label: 'დასრულებული', color: 'green' },
}

// მრავალჯერადი პროექტის ქარდი — გამოიყენება მთავარ გვერდზე და პროექტების გვერდზე
export default function ProjectCard({ project, actions }) {
  const status = statusInfo[project.status] || statusInfo.planned
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
        <Badge color={status.color}>{status.label}</Badge>
      </div>
      {project.description && <p className="mb-4 text-sm text-slate-600">{project.description}</p>}
      {project.technologies?.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <li key={t}>
              <Badge color="brand">{t}</Badge>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-sm text-slate-500">
        <span>
          {project.owner ? `👤 ${project.owner.firstName} ${project.owner.lastName}` : '👤 —'}
        </span>
        {actions}
      </div>
    </article>
  )
}
