import {
  DangerButton,
  Field,
  Input,
  Inspector,
  Select,
  TextArea,
} from '../../styles/mindMapStyles'
import { useEffect, useState } from 'react'

export function MindMapInspector({ selected, nodes = [], edges = [], onChange, onDelete }) {
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    setConfirming(false)
  }, [selected?.id])

  function wouldCreateCycle(candidateId) {
    const visited = new Set()
    let frontier = [selected.id]

    while (frontier.length) {
      const current = frontier.pop()
      if (visited.has(current)) continue
      visited.add(current)
      if (current === candidateId) return true

      edges
        .filter((edge) => edge.source === current)
        .forEach((edge) => frontier.push(edge.target))
    }

    return false
  }


  if (!selected) return null
  const incomingEdges = edges.filter((edge) => edge.target === selected.id)
  const currentParentId = incomingEdges.length > 0
    ? incomingEdges[incomingEdges.length - 1].source
    : ''

  return (
    <Inspector>
      <Field>
        Título
        <Input value={selected.title} onChange={(event) => onChange('title', event.target.value)} />
      </Field>
      <Field>
        Ideia pai
        <Select
          value={currentParentId}
          onChange={(event) => onChange('parentId', event.target.value)}
        >
          <option value="">Nenhuma (ideia raiz)</option>
          {nodes
            .filter((node) => node.id !== selected.id)
            .filter((node) => !wouldCreateCycle(node.id))
            .map((node) => (
              <option key={node.id} value={node.id}>
                {node.title || 'Ideia sem título'}
              </option>
            ))}
        </Select>
      </Field>
      <Field>
        Descrição
        <TextArea value={selected.description} onChange={(event) => onChange('description', event.target.value)} />
      </Field>
      <Field>
        Resumo
        <TextArea
          value={selected.summary || ''}
          onChange={(event) => onChange('summary', event.target.value)}
          placeholder="Síntese curta para leitura rápida"
        />
      </Field>
      <Field>
        Conteúdo detalhado
        <TextArea
          value={selected.details || ''}
          onChange={(event) => onChange('details', event.target.value)}
          placeholder="Evidências, análise, riscos e observações"
        />
      </Field>
      <Field>
        Fonte ou referência
        <Input
          value={selected.source || ''}
          onChange={(event) => onChange('source', event.target.value)}
          placeholder="URL, documento ou artigo"
        />
      </Field>
      <Field>
        Tags
        <Input
          value={Array.isArray(selected.tags) ? selected.tags.join(', ') : ''}
          onChange={(event) => onChange('tags', event.target.value.split(',').map((tag) => tag.trim()).filter(Boolean))}
          placeholder="NIST, cloud, vulnerabilidade"
        />
      </Field>
      <Field>
        Severidade
        <Select
          value={selected.severity || 'medium'}
          onChange={(event) => onChange('severity', event.target.value)}
        >
          <option value="low">Baixa</option>
          <option value="medium">Média</option>
          <option value="high">Alta</option>
          <option value="critical">Crítica</option>
        </Select>
      </Field>
      <Field>
        Status
        <Select
          value={selected.status || 'draft'}
          onChange={(event) => onChange('status', event.target.value)}
        >
          <option value="draft">Rascunho</option>
          <option value="review">Em revisão</option>
          <option value="validated">Validado</option>
          <option value="archived">Arquivado</option>
        </Select>
      </Field>
      {confirming ? (
        <DangerButton type="button" onClick={() => {
          onDelete()
          setConfirming(false)
        }}>
          Confirmar exclusão
        </DangerButton>
      ) : (
        <DangerButton type="button" onClick={() => setConfirming(true)}>
          Excluir ideia
        </DangerButton>
      )}
    </Inspector>
  )
}
