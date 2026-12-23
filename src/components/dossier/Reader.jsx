import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { BLOCK_TYPES, STATUS } from '../../constants/dossiers'
import { Button, Input, Muted } from './styles'

const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: 20px;
  background: rgba(3, 5, 8, 0.78); backdrop-filter: blur(8px);
`
const Sheet = styled.article`
  width: min(720px, 100%); max-height: calc(100vh - 40px); display: flex; flex-direction: column;
  border: 1px solid #303844; border-top: 4px solid ${(p) => p.$color}; border-radius: 16px;
  background: #11151d; box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55);
`
const Head = styled.header` padding: 20px 24px 0; h2 { margin: 8px 0 0; font-size: 24px; } `
const Row = styled.div`
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
`
const Type = styled.span` color: ${(p) => p.$color}; font-size: 12px; font-weight: 800; text-transform: uppercase; `
const Body = styled.div` flex: 1; overflow-y: auto; padding: 18px 24px; min-height: 180px; `
const Text = styled.div`
  white-space: pre-wrap; overflow-wrap: anywhere; font-size: 15px; line-height: 1.75; color: #dfe6ef;
  a { color: #45f0b8; }
`
const Code = styled.pre`
  margin: 0; padding: 16px; border-radius: 10px; background: #07090d; border: 1px solid #262f3b;
  color: #b9afff; font-size: 13px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere;
`
const Hint = styled.p` margin: 0; color: #7f8998; font-style: italic; `
const Foot = styled.footer` display: grid; gap: 12px; padding: 16px 24px 20px; border-top: 1px solid #252b35; `
const Statuses = styled.div` display: flex; gap: 6px; `
const StatusButton = styled.button`
  height: 32px; padding: 0 12px; border-radius: 16px; font-size: 11px; font-weight: 800; cursor: pointer;
  border: 1px solid ${(p) => p.$active ? p.$color : '#303844'};
  background: ${(p) => p.$active ? `${p.$color}22` : 'transparent'};
  color: ${(p) => p.$active ? p.$color : '#7f8998'};
`
const Form = styled.form` display: grid; gap: 12px; padding: 20px 24px; overflow-y: auto; `
const Select = styled.select`
  height: 42px; padding: 0 12px; border: 1px solid #303844; border-radius: 8px;
  background: #0d1016; color: #edf2f7;
`
const Area = styled.textarea`
  min-height: 240px; padding: 12px; resize: vertical; outline: none; line-height: 1.6;
  border: 1px solid #303844; border-radius: 8px; background: #0d1016; color: #edf2f7;
  &:focus { border-color: #45f0b8; }
`

// Transforma URLs em links sem interpretar HTML.
function linkify(text) {
  return text.split(/(https?:\/\/[^\s<>"]+)/g).map((part, index) =>
    index % 2
      ? <a key={index} href={part} target="_blank" rel="noreferrer noopener">{part}</a>
      : part,
  )
}

export function Reader({ block, position, total, sections, startEditing, onChange, onDelete, onStep, onClose }) {
  const [draft, setDraft] = useState(startEditing ? block : null)
  const [copied, setCopied] = useState(false)
  const type = BLOCK_TYPES[block.type] || BLOCK_TYPES.concept

  useEffect(() => {
    function onKey(event) {
      // Durante a edição, setas e Esc pertencem ao formulário (evita perder o texto).
      if (draft) return
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onStep(1)
      if (event.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [draft, onClose, onStep])

  const set = (field, value) => setDraft((current) => ({ ...current, [field]: value }))

  function save(event) {
    event.preventDefault()
    onChange({
      ...draft,
      title: draft.title.trim() || 'Sem título',
      section: draft.section.trim() || 'Geral',
    })
    setDraft(null)
  }

  async function copy() {
    await navigator.clipboard.writeText(block.content)
    setCopied(true)
  }

  return (
    <Backdrop onMouseDown={(event) => event.target === event.currentTarget && !draft && onClose()}>
      <Sheet $color={type.color} role="dialog" aria-modal="true" aria-label={block.title}>
        {draft ? (
          <Form onSubmit={save}>
            <Input aria-label="Título" value={draft.title} onChange={(event) => set('title', event.target.value)} placeholder="Título" autoFocus />
            <Row>
              <Select aria-label="Tipo" value={draft.type} onChange={(event) => set('type', event.target.value)}>
                {Object.entries(BLOCK_TYPES).map(([value, item]) => <option key={value} value={value}>{item.label}</option>)}
              </Select>
              <Input aria-label="Seção" list="dossier-sections" value={draft.section} onChange={(event) => set('section', event.target.value)} placeholder="Seção" style={{ flex: 1, width: 'auto' }} />
              <datalist id="dossier-sections">
                {sections.map((section) => <option key={section} value={section} />)}
              </datalist>
            </Row>
            <Area aria-label="Conteúdo" value={draft.content} onChange={(event) => set('content', event.target.value)} placeholder={block.hint || 'Escreva aqui...'} />
            <Row>
              <Button type="button" $danger onClick={onDelete}>Excluir cartão</Button>
              <Row>
                <Button type="button" onClick={() => setDraft(null)}>Cancelar</Button>
                <Button type="submit" $primary>Salvar</Button>
              </Row>
            </Row>
          </Form>
        ) : (
          <>
            <Head>
              <Row>
                <Type $color={type.color}>{type.icon} {type.label} · {block.section}</Type>
                <Row>
                  {block.type === 'command' && block.content && <Button type="button" onClick={copy}>{copied ? 'Copiado' : 'Copiar'}</Button>}
                  <Button type="button" onClick={() => setDraft(block)}>Editar</Button>
                  <Button type="button" aria-label="Fechar" onClick={onClose}>×</Button>
                </Row>
              </Row>
              <h2>{block.title}</h2>
            </Head>
            <Body>
              {!block.content ? <Hint>{block.hint || 'Sem conteúdo ainda.'} Clique em Editar para preencher.</Hint>
                : block.type === 'command' ? <Code>{block.content}</Code>
                  : <Text>{linkify(block.content)}</Text>}
            </Body>
            <Foot>
              <Row>
                <Statuses role="group" aria-label="Situação do estudo">
                  {Object.entries(STATUS).map(([value, item]) => (
                    <StatusButton key={value} type="button" $color={item.color} $active={block.status === value} aria-pressed={block.status === value} onClick={() => onChange({ ...block, status: value })}>
                      {item.label}
                    </StatusButton>
                  ))}
                </Statuses>
                <Muted>Cartão {position + 1} de {total} · setas do teclado navegam</Muted>
              </Row>
              <Row>
                <Button type="button" disabled={position === 0} onClick={() => onStep(-1)}>← Anterior</Button>
                <Button type="button" $primary disabled={position === total - 1} onClick={() => onStep(1)}>Próximo →</Button>
              </Row>
            </Foot>
          </>
        )}
      </Sheet>
    </Backdrop>
  )
}
