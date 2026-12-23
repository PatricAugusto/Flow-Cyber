export const EMPTY_FILTERS = { priority: '', assignee: '', tag: '', due: '' }

export const PRIORITY_OPTIONS = [
  { value: 'high', label: 'Alta' },
  { value: 'medium', label: 'Média' },
  { value: 'low', label: 'Baixa' },
]

export const DUE_OPTIONS = [
  { value: 'overdue', label: 'Atrasadas' },
  { value: 'today', label: 'Vence hoje' },
  { value: 'week', label: 'Próximos 7 dias' },
  { value: 'none', label: 'Sem prazo' },
]

// Data local no formato AAAA-MM-DD (toISOString usaria UTC e mudaria o dia à noite).
function toDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function matchesDue(research, due, now) {
  const dueDate = research.due_date?.slice(0, 10)
  if (due === 'none') return !dueDate
  if (!dueDate) return false

  const today = toDateKey(now)
  if (due === 'today') return dueDate === today
  // Pesquisas concluídas não contam como atrasadas nem como prazo a vencer.
  if (research.status === 'done') return false
  if (due === 'overdue') return dueDate < today

  const limit = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7)
  return dueDate >= today && dueDate <= toDateKey(limit)
}

export function filterResearches(researches, filters, now = new Date()) {
  const { priority, assignee, tag, due } = filters
  return researches.filter((research) =>
    (!priority || research.priority === priority)
    && (!assignee || research.assignee === assignee)
    && (!tag || research.tags?.includes(tag))
    && (!due || matchesDue(research, due, now)),
  )
}

// O valor selecionado continua na lista mesmo que nenhum card o use mais.
export function uniqueOptions(values, selected) {
  return [...new Set([...values, selected].filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'pt-BR'))
}
