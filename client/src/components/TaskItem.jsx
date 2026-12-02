import { Badge } from './ui.jsx'

const priorityInfo = {
  low: { label: 'დაბალი', color: 'slate' },
  medium: { label: 'საშუალო', color: 'amber' },
  high: { label: 'მაღალი', color: 'red' },
}

export default function TaskItem({ task, onToggle, onDelete }) {
  const priority = priorityInfo[task.priority] || priorityInfo.medium
  return (
    <li className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-brand-600"
        aria-label={`შესრულებულია: ${task.title}`}
      />
      <div className="min-w-0 flex-1">
        <p className={`font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{task.title}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Badge color={priority.color}>{priority.label}</Badge>
          {task.project && <span>📁 {task.project.title}</span>}
          {task.assignee && <span>👤 {task.assignee.firstName} {task.assignee.lastName}</span>}
          {task.dueDate && <span>📅 {new Date(task.dueDate).toLocaleDateString('ka-GE')}</span>}
        </div>
      </div>
      <button onClick={() => onDelete(task)} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="წაშლა">
        🗑️
      </button>
    </li>
  )
}
