import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { KANBAN_COLUMNS } from '../constants/columns'
import { useResearchActivity } from '../hooks/useResearchActivity'

const emptyDraft = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  assignee: '',
  due_date: '',
  tags: '',
}

const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 50;
  display: grid; place-items: center; padding: 24px;
  background: rgba(3, 5, 8, 0.78); backdrop-filter: blur(8px);
`
const Dialog = styled.section`
  width: min(620px, 100%);
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  background: rgba(17, 21, 29, 0.96);
  backdrop-filter: blur(18px);
  border: 1px solid #2b3340;
  border-radius: 12px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48);
`
const Header = styled.header`
  display: flex; align-items: center; justify-content: space-between;
  height: 64px; padding: 0 22px;
  border-bottom: 1px solid #252c37;
`
const Title = styled.h2` margin: 0; font-size: 16px; letter-spacing: -0.2px; `
const CloseButton = styled.button`
  width: 32px; height: 32px; border: 1px solid #303844;
  border-radius: 7px; background: #171c25; color: #9da7b5; cursor: pointer;
`
const Form = styled.form`
  display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
  padding: 22px;
  @media (max-width: 620px) { grid-template-columns: 1fr; }
`
const Field = styled.label`
  display: grid; gap: 7px;
  color: #aab3c0; font-size: 11px; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.55px;
`
const WideField = styled(Field)` grid-column: 1 / -1; `
const Input = styled.input`
  width: 100%; height: 42px; border: 1px solid #303844;
  border-radius: 8px; background: #0d1016; color: #edf2f7;
  padding: 0 12px; outline: none;
  &:focus { border-color: #45f0b8; box-shadow: 0 0 0 3px rgba(69, 240, 184, 0.08); }
`
const TextArea = styled.textarea`
  width: 100%; min-height: 92px; resize: vertical;
  border: 1px solid #303844; border-radius: 8px;
  background: #0d1016; color: #edf2f7; padding: 11px 12px; outline: none;
  &:focus { border-color: #45f0b8; box-shadow: 0 0 0 3px rgba(69, 240, 184, 0.08); }
`
const Select = styled.select`
  width: 100%; height: 42px; border: 1px solid #303844;
  border-radius: 8px; background: #0d1016; color: #edf2f7;
  padding: 0 12px; outline: none;
`
const Footer = styled.footer`
  grid-column: 1 / -1;
  display: flex; justify-content: flex-end; gap: 10px;
`
const SecondaryButton = styled.button`
  height: 40px; padding: 0 14px; border: 1px solid #303844;
  border-radius: 8px; background: #171c25; color: #bdc5cf; font-weight: 700; cursor: pointer;
`
const SaveButton = styled.button`
  height: 40px; padding: 0 16px; border: 1px solid rgba(69, 240, 184, 0.32);
  border-radius: 8px; background: #45f0b8; color: #092016; font-weight: 800; cursor: pointer;
`

const ActivitySection = styled.section`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid #252c37;
  @media (max-width: 620px) { grid-template-columns: 1fr; }
`

const ActivityPanel = styled.div`
  min-width: 0;
  padding: 14px;
  border: 1px solid #252c37;
  border-radius: 10px;
  background: #0d1016;
`

const ActivityTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 12px;
  color: #e8edf3;
`

const ActivityList = styled.div`
  display: grid;
  gap: 8px;
  max-height: 180px;
  overflow-y: auto;
`

const CommentItem = styled.div`
  display: grid;
  gap: 6px;
  padding: 10px;
  border: 1px solid #252c37;
  border-radius: 8px;
  background: #11151d;
  color: #b8c1cc;
  font-size: 12px;
`

const AttachmentItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 42px;
  padding: 8px 10px;
  border: 1px solid #252c37;
  border-radius: 8px;
  background: #11151d;
`

const AttachmentName = styled.a`
  min-width: 0;
  color: #dfe6ef;
  font-size: 12px;
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  &:hover { color: #8cf8e3; }
`

const SmallButton = styled.button`
  height: 28px;
  padding: 0 8px;
  border: 1px solid #303844;
  border-radius: 7px;
  background: #171c25;
  color: #b8c1cc;
  font-size: 10px;
  cursor: pointer;
`

const CommentForm = styled.form`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  margin-top: 10px;
`

function draftFromCard(card) {
  if (!card) return emptyDraft
  return {
    title: card.title || '',
    description: card.description || '',
    status: card.status || 'todo',
    priority: card.priority || 'medium',
    assignee: card.assignee || '',
    due_date: card.due_date ? card.due_date.slice(0, 10) : '',
    tags: Array.isArray(card.tags) ? card.tags.join(', ') : '',
  }
}

export function ResearchModal({ card, onClose, onSave }) {
  const [draft, setDraft] = useState(() => draftFromCard(card))
  const [saving, setSaving] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [uploading, setUploading] = useState(false)
  const isEditing = Boolean(card)
  const activity = useResearchActivity(card?.id)

  useEffect(() => {
    setDraft(draftFromCard(card))
  }, [card])

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  async function submitComment(event) {
    event.preventDefault()
    if (!commentText.trim()) return
    await activity.addComment(commentText.trim())
    setCommentText('')
  }

  async function uploadFile(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      await activity.uploadAttachment(file)
      event.target.value = ''
    } finally {
      setUploading(false)
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (!draft.title.trim()) return

    setSaving(true)
    try {
      await onSave({
        ...draft,
        title: draft.title.trim(),
        description: draft.description.trim(),
        assignee: draft.assignee.trim(),
        tags: draft.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        due_date: draft.due_date || null,
      })
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Backdrop onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <Dialog role="dialog" aria-modal="true" aria-labelledby="research-modal-title">
        <Header>
          <Title id="research-modal-title">{isEditing ? 'Editar pesquisa' : 'Nova pesquisa'}</Title>
          <CloseButton type="button" aria-label="Fechar" onClick={onClose}>×</CloseButton>
        </Header>
        <Form onSubmit={submit}>
          <WideField>
            Título
            <Input value={draft.title} onChange={(event) => update('title', event.target.value)} required />
          </WideField>
          <WideField>
            Descrição
            <TextArea value={draft.description} onChange={(event) => update('description', event.target.value)} />
          </WideField>
          <Field>
            Status
            <Select value={draft.status} onChange={(event) => update('status', event.target.value)}>
              {KANBAN_COLUMNS.map((column) => (
                <option key={column.id} value={column.id}>{column.label}</option>
              ))}
            </Select>
          </Field>
          <Field>
            Prioridade
            <Select value={draft.priority} onChange={(event) => update('priority', event.target.value)}>
              <option value="low">Baixa</option>
              <option value="medium">Média</option>
              <option value="high">Alta</option>
            </Select>
          </Field>
          <Field>
            Responsável
            <Input value={draft.assignee} onChange={(event) => update('assignee', event.target.value)} />
          </Field>
          <Field>
            Prazo
            <Input type="date" value={draft.due_date} onChange={(event) => update('due_date', event.target.value)} />
          </Field>
          <WideField>
            Tags
            <Input value={draft.tags} onChange={(event) => update('tags', event.target.value)} placeholder="Cloud, AWS, incident response" />
          </WideField>
          {isEditing && (
            <ActivitySection>
              <ActivityPanel>
                <ActivityTitle>Comentários</ActivityTitle>
                <ActivityList>
                  {activity.comments.map((comment) => (
                    <CommentItem key={comment.id}>
                      <span>{comment.content}</span>
                      <SmallButton type="button" onClick={() => activity.removeComment(comment.id)}>
                        Remover
                      </SmallButton>
                    </CommentItem>
                  ))}
                  {activity.comments.length === 0 && (
                    <CommentItem>Nenhum comentário.</CommentItem>
                  )}
                </ActivityList>
                <CommentForm onSubmit={submitComment}>
                  <Input
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    placeholder="Adicionar comentário"
                  />
                  <SmallButton type="submit">Enviar</SmallButton>
                </CommentForm>
              </ActivityPanel>
              <ActivityPanel>
                <ActivityTitle>Anexos</ActivityTitle>
                <ActivityList>
                  {activity.attachments.map((attachment) => (
                    <AttachmentItem key={attachment.id}>
                      <AttachmentName
                        href={`/api/researches/attachments/${attachment.id}/download`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {attachment.original_name}
                      </AttachmentName>
                      <SmallButton type="button" onClick={() => activity.removeAttachment(attachment.id)}>
                        Remover
                      </SmallButton>
                    </AttachmentItem>
                  ))}
                  {activity.attachments.length === 0 && (
                    <CommentItem>Nenhum anexo.</CommentItem>
                  )}
                </ActivityList>
                <Field style={{ marginTop: 10 }}>
                  Arquivo
                  <Input type="file" onChange={uploadFile} disabled={uploading} />
                </Field>
              </ActivityPanel>
            </ActivitySection>
          )}
          <Footer>
            <SecondaryButton type="button" onClick={onClose}>Cancelar</SecondaryButton>
            <SaveButton type="submit" disabled={saving}>
              {saving ? 'Salvando...' : isEditing ? 'Salvar alterações' : 'Criar pesquisa'}
            </SaveButton>
          </Footer>
        </Form>
      </Dialog>
    </Backdrop>
  )
}
