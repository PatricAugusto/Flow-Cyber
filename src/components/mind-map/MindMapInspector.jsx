import {
  DangerButton,
  Field,
  Input,
  Inspector,
  Select,
  TextArea,
} from '../../styles/mindMapStyles'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'

const FieldHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`

const ExpandButton = styled.button`
  height: 24px;
  padding: 0 7px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.bg.elevated};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 10px;
  font-weight: 800;
  cursor: pointer;
  text-transform: none;

  &:hover {
    border-color: ${({ theme }) => theme.colors.cyan.border};
    color: ${({ theme }) => theme.colors.cyan[300]};
  }
`

const ExpandBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(3, 5, 8, 0.78);
  backdrop-filter: blur(8px);
`

const ExpandDialog = styled.section`
  width: min(820px, 100%);
  max-height: calc(100dvh - 48px);
  display: grid;
  grid-template-rows: auto 1fr auto;
  border: 1px solid ${({ theme }) => theme.colors.line.strong};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.bg.overlay};
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48);
  overflow: hidden;
`

const ExpandHeader = styled.header`
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line.subtle};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 14px;
  font-weight: 800;
  text-transform: none;
`

const ExpandTextArea = styled(TextArea)`
  width: calc(100% - 36px);
  min-height: min(58dvh, 540px);
  margin: 18px;
  box-sizing: border-box;
  resize: none;
  font-size: 14px;
  line-height: 1.65;
  text-transform: none;
`

const ExpandFooter = styled.footer`
  display: flex;
  justify-content: flex-end;
  padding: 12px 18px;
  border-top: 1px solid ${({ theme }) => theme.colors.line.subtle};
`

const CloseExpandButton = styled.button`
  height: 38px;
  padding: 0 14px;
  border: 1px solid ${({ theme }) => theme.colors.cyan.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.cyan.tint};
  color: ${({ theme }) => theme.colors.cyan[300]};
  font-weight: 800;
  cursor: pointer;
`

const ReadCardButton = styled.button`
  width: 100%;
  height: 38px;
  margin-bottom: 12px;
  border: 1px solid ${({ theme }) => theme.colors.cyan.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.cyan.tint};
  color: ${({ theme }) => theme.colors.cyan[300]};
  font-weight: 800;
  cursor: pointer;
`

const ReadBackdrop = styled(ExpandBackdrop)``

const ReadDialog = styled.section`
  width: min(980px, 100%);
  max-height: calc(100dvh - 48px);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  border: 1px solid ${({ theme }) => theme.colors.line.strong};
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.bg.overlay};
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48);
  overflow: hidden;
`

const ReadHeader = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  padding: 22px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line.subtle};
`

const ReadTitle = styled.div`
  min-width: 0;

  h2 {
    margin: 0 0 6px;
    color: ${({ theme }) => theme.colors.text.strong};
    font-size: 22px;
    line-height: 1.25;
  }

  span {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 12px;
  }
`

const ReadContent = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  overflow-y: auto;
  padding: 22px 24px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

const ReadSection = styled.section`
  grid-column: ${(p) => p.$wide ? '1 / -1' : 'auto'};
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.bg.canvas};

  h3 {
    margin: 0 0 8px;
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 10px;
    letter-spacing: 0.55px;
    text-transform: uppercase;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    font-size: 14px;
    line-height: 1.7;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  a {
    color: ${({ theme }) => theme.colors.cyan[300]};
    overflow-wrap: anywhere;
  }
`

const ReadFooter = styled.footer`
  display: flex;
  justify-content: flex-end;
  padding: 12px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.line.subtle};
`

export function MindMapInspector({
  selected,
  nodes = [],
  edges = [],
  onChange,
  onDelete,
  readingCard = false,
  onReadingCardChange,
}) {
  const [confirming, setConfirming] = useState(false)
  const [expandedField, setExpandedField] = useState(null)

  useEffect(() => {
    setConfirming(false)
    setExpandedField(null)
    onReadingCardChange?.(false)
  }, [selected?.id])

  useEffect(() => {
    if (!expandedField && !readingCard) return

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setExpandedField(null)
        onReadingCardChange?.(false)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [expandedField, readingCard, onReadingCardChange])

  useEffect(() => {
    if (!expandedField && !readingCard) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [expandedField, readingCard])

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
    <>
      <Inspector>
      <ReadCardButton type="button" onClick={() => onReadingCardChange?.(true)}>
        ↗ Ler card completo
      </ReadCardButton>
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
        <FieldHeader>
          <span>Descrição</span>
          <ExpandButton type="button" onClick={() => setExpandedField({ field: 'description', label: 'Descrição' })}>
            ↗ Ampliar
          </ExpandButton>
        </FieldHeader>
        <TextArea
          value={selected.description || ''}
          readOnly
          title="Clique para ampliar e editar"
          onClick={() => setExpandedField({ field: 'description', label: 'Descrição' })}
        />
      </Field>
      <Field>
        <FieldHeader>
          <span>Resumo</span>
          <ExpandButton type="button" onClick={() => setExpandedField({ field: 'summary', label: 'Resumo' })}>
            ↗ Ampliar
          </ExpandButton>
        </FieldHeader>
        <TextArea
          value={selected.summary || ''}
          readOnly
          title="Clique para ampliar e editar"
          onClick={() => setExpandedField({ field: 'summary', label: 'Resumo' })}
          placeholder="Síntese curta para leitura rápida"
        />
      </Field>
      <Field>
        <FieldHeader>
          <span>Conteúdo detalhado</span>
          <ExpandButton type="button" onClick={() => setExpandedField({ field: 'details', label: 'Conteúdo detalhado' })}>
            ↗ Ampliar
          </ExpandButton>
        </FieldHeader>
        <TextArea
          value={selected.details || ''}
          readOnly
          title="Clique para ampliar e editar"
          onClick={() => setExpandedField({ field: 'details', label: 'Conteúdo detalhado' })}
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
      {expandedField && createPortal(
        <ExpandBackdrop onMouseDown={(event) => {
          if (event.target === event.currentTarget) setExpandedField(null)
        }}>
          <ExpandDialog role="dialog" aria-modal="true" aria-labelledby="expanded-field-title">
            <ExpandHeader id="expanded-field-title">
              <span>{expandedField.label}</span>
              <CloseExpandButton type="button" onClick={() => setExpandedField(null)}>
                Fechar
              </CloseExpandButton>
            </ExpandHeader>
            <ExpandTextArea
              autoFocus
              value={selected[expandedField.field] || ''}
              onChange={(event) => onChange(expandedField.field, event.target.value)}
              placeholder={expandedField.field === 'details'
                ? 'Evidências, análise, riscos e observações'
                : expandedField.field === 'summary'
                  ? 'Síntese curta para leitura rápida'
                  : 'Descreva esta ideia'}
            />
            <ExpandFooter>
              <CloseExpandButton type="button" onClick={() => setExpandedField(null)}>
                Concluído
              </CloseExpandButton>
            </ExpandFooter>
          </ExpandDialog>
        </ExpandBackdrop>,
        document.body,
      )}
      {readingCard && createPortal(
        <ReadBackdrop onMouseDown={(event) => {
          if (event.target === event.currentTarget) onReadingCardChange?.(false)
        }}>
          <ReadDialog role="dialog" aria-modal="true" aria-labelledby="read-card-title">
            <ReadHeader>
              <ReadTitle>
                <h2 id="read-card-title">{selected.title || 'Ideia sem título'}</h2>
                <span>
                  {selected.status === 'validated' ? 'Validado'
                    : selected.status === 'review' ? 'Em revisão'
                      : selected.status === 'archived' ? 'Arquivado'
                        : 'Rascunho'}
                </span>
              </ReadTitle>
              <CloseExpandButton type="button" onClick={() => onReadingCardChange?.(false)}>
                Fechar
              </CloseExpandButton>
            </ReadHeader>
            <ReadContent>
              <ReadSection $wide>
                <h3>Descrição</h3>
                <p>{selected.description || 'Sem descrição'}</p>
              </ReadSection>
              <ReadSection>
                <h3>Resumo</h3>
                <p>{selected.summary || 'Sem resumo'}</p>
              </ReadSection>
              <ReadSection>
                <h3>Ideia pai</h3>
                <p>
                  {currentParentId
                    ? nodes.find((node) => node.id === currentParentId)?.title || 'Ideia sem título'
                    : 'Nenhuma — ideia raiz'}
                </p>
              </ReadSection>
              <ReadSection $wide>
                <h3>Conteúdo detalhado</h3>
                <p>{selected.details || 'Nenhum conteúdo detalhado registrado'}</p>
              </ReadSection>
              <ReadSection>
                <h3>Fonte ou referência</h3>
                {selected.source ? (
                  /^https?:\/\//i.test(selected.source)
                    ? <a href={selected.source} target="_blank" rel="noreferrer">{selected.source}</a>
                    : <p>{selected.source}</p>
                ) : <p>Sem fonte ou referência</p>}
              </ReadSection>
              <ReadSection>
                <h3>Tags</h3>
                <p>
                  {Array.isArray(selected.tags) && selected.tags.length
                    ? selected.tags.join(', ')
                    : 'Nenhuma tag'}
                </p>
              </ReadSection>
              <ReadSection>
                <h3>Severidade</h3>
                <p>
                  {selected.severity === 'critical' ? 'Crítica'
                    : selected.severity === 'high' ? 'Alta'
                      : selected.severity === 'low' ? 'Baixa'
                        : 'Média'}
                </p>
              </ReadSection>
            </ReadContent>
            <ReadFooter>
              <CloseExpandButton type="button" onClick={() => onReadingCardChange?.(false)}>
                Concluído
              </CloseExpandButton>
            </ReadFooter>
          </ReadDialog>
        </ReadBackdrop>,
        document.body,
      )}
    </>
  )
}
