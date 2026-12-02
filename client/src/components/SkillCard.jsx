export default function SkillCard({ skill }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-3">
        <span className="text-2xl" aria-hidden="true">{skill.icon}</span>
        <h3 className="font-semibold text-slate-900">{skill.name}</h3>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100" aria-label={skill.name}>
        <div className="h-full rounded-full bg-brand-600" style={{ width: `${skill.level}%` }} />
      </div>
    </article>
  )
}
