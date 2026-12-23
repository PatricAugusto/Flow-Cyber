import styled from 'styled-components'
import { DUE_OPTIONS, PRIORITY_OPTIONS, uniqueOptions } from '../utils/researchFilters'

const Bar = styled.div`
  display: flex; flex-wrap: wrap; align-items: end; gap: 10px;
  margin-bottom: 16px;
`
const Field = styled.label`
  display: grid; gap: 4px; width: 170px;
  color: #7f8998; font-size: 11px; font-weight: 700;
  @media (max-width: 620px) { width: calc(50% - 5px); }
`
const Select = styled.select`
  width: 100%; height: 36px; padding: 0 10px;
  border: 1px solid ${(p) => p.value ? 'rgba(69, 240, 184, 0.45)' : '#303844'};
  border-radius: 8px; background: #0d1016; color: #edf2f7;
  font-size: 12px; cursor: pointer;
`
const Summary = styled.span`
  display: flex; align-items: center; gap: 10px; height: 36px;
  color: #9da7b5; font-size: 12px;
`
const ClearButton = styled.button`
  border: 0; background: transparent; color: #45f0b8;
  font-size: 12px; font-weight: 800; cursor: pointer;
`

export function KanbanFilters({ researches, filters, visibleCount, onChange, onClear }) {
  const assignees = uniqueOptions(researches.map((research) => research.assignee), filters.assignee)
  const tags = uniqueOptions(researches.flatMap((research) => research.tags || []), filters.tag)
  const fields = [
    { key: 'priority', label: 'Prioridade', empty: 'Todas', options: PRIORITY_OPTIONS },
    { key: 'assignee', label: 'Responsável', empty: 'Todos', options: assignees.map((value) => ({ value, label: value })) },
    { key: 'tag', label: 'Tag', empty: 'Todas', options: tags.map((value) => ({ value, label: value })) },
    { key: 'due', label: 'Prazo', empty: 'Todos', options: DUE_OPTIONS },
  ]
  const active = Object.values(filters).some(Boolean)

  return (
    <Bar role="group" aria-label="Filtros do Kanban">
      {fields.map((field) => (
        <Field key={field.key}>
          {field.label}
          <Select value={filters[field.key]} onChange={(event) => onChange(field.key, event.target.value)}>
            <option value="">{field.empty}</option>
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </Select>
        </Field>
      ))}
      {active && (
        <Summary role="status">
          {visibleCount} de {researches.length} pesquisas
          <ClearButton type="button" onClick={onClear}>Limpar filtros</ClearButton>
        </Summary>
      )}
    </Bar>
  )
}
