import {
  TooltipMeta,
  Tooltip,
  TooltipDescription,
  TooltipTitle,
} from '../../styles/mindMapTooltipStyles'

export function MindMapTooltip({ title, description, summary, tags = [], severity, status }) {
  return (
    <Tooltip role="tooltip">
      <TooltipTitle>{title}</TooltipTitle>
      <TooltipDescription>
        {summary?.trim() || description?.trim() || 'Sem descrição adicionada.'}
      </TooltipDescription>
      {(tags.length > 0 || severity || status) && (
        <TooltipMeta>
          {severity && <span>{severity}</span>}
          {status && <span>{status}</span>}
          {tags.slice(0, 3).map((tag) => <span key={tag}>#{tag}</span>)}
        </TooltipMeta>
      )}
    </Tooltip>
  )
}
