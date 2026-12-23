import { useEffect, useState } from 'react'
import styled from 'styled-components'

const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 40;
  background: rgba(3, 5, 8, 0.62); backdrop-filter: blur(5px);
`
const Drawer = styled.aside`
  width: min(360px, calc(100vw - 24px)); height: 100%;
  margin-left: 72px; padding: 22px;
  background: rgba(16, 20, 28, 0.94);
  backdrop-filter: blur(18px);
  border-right: 1px solid #29303a;
  box-shadow: 24px 0 70px rgba(0, 0, 0, 0.38);
  @media (max-width: 620px) {
    margin-left: 0;
    width: 100%;
  }
`
const Header = styled.header`
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 22px;
`
const Title = styled.h2` margin: 0; font-size: 16px; `
const CloseButton = styled.button`
  width: 32px; height: 32px; border: 1px solid #303844;
  border-radius: 7px; background: #171c25; color: #9da7b5; cursor: pointer;
`
const BoardList = styled.div` display: grid; gap: 8px; `
const BoardItem = styled.div`
  width: 100%; min-height: 58px;
  display: flex; align-items: stretch;
  border: 1px solid ${(p) => p.$active ? 'rgba(69, 240, 184, 0.38)' : '#252b35'};
  border-radius: 8px; background: ${(p) => p.$active ? 'rgba(69, 240, 184, 0.07)' : '#151922'};
  overflow: hidden;
  transition: border-color 160ms ease, background 160ms ease;
`
const BoardSelect = styled.button`
  flex: 1; min-width: 0; padding: 10px 12px;
  display: flex; align-items: center; justify-content: space-between;
  border: 0; background: transparent;
  color: #dfe6ef; text-align: left; cursor: pointer;
`
const BoardName = styled.span` display: grid; gap: 3px; font-size: 13px; font-weight: 800; `
const BoardDescription = styled.small` color: #7f8998; font-weight: 500; `
const Count = styled.span`
  min-width: 28px; height: 28px; border-radius: 6px;
  display: grid; place-items: center;
  background: #202631; color: #9da7b5; font-size: 11px;
`
const CreateForm = styled.form`
  display: grid; gap: 10px; margin-top: 18px;
  padding-top: 18px; border-top: 1px solid #252c37;
`
const Input = styled.input`
  height: 42px; border: 1px solid #303844;
  border-radius: 8px; background: #0d1016; color: #edf2f7;
  padding: 0 12px; outline: none;
`
const CreateButton = styled.button`
  height: 42px; border: 1px solid rgba(69, 240, 184, 0.32);
  border-radius: 8px; background: #45f0b8; color: #092016;
  font-weight: 800; cursor: pointer;
`
const DeleteButton = styled.button`
  width: 42px; border: 0; border-left: 1px solid #252b35;
  background: transparent; color: #7f8998; cursor: pointer;
  transition: color 120ms, background 120ms;
  &:hover { color: #ff7d7d; background: rgba(255, 94, 94, 0.08); }
`
const ConfirmationBackdrop = styled(Backdrop)` z-index: 60; `
const Confirmation = styled.div`
  width: min(420px, calc(100vw - 48px)); margin: auto;
  padding: 22px; background: #11151d;
  border: 1px solid #303844; border-radius: 12px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48);
`
const ConfirmationText = styled.p`
  margin: 8px 0 20px; color: #98a2b3; font-size: 13px; line-height: 1.5;
`
const ConfirmationError = styled.p`
  margin: -8px 0 16px; color: #ff7d7d; font-size: 13px;
`
const ConfirmationActions = styled.div`
  display: flex; justify-content: flex-end; gap: 10px;
`
const CancelButton = styled.button`
  height: 40px; padding: 0 14px; border: 1px solid #303844;
  border-radius: 8px; background: #171c25; color: #bdc5cf; font-weight: 700; cursor: pointer;
`
const ConfirmDeleteButton = styled.button`
  height: 40px; padding: 0 14px; border: 1px solid rgba(255, 125, 125, 0.32);
  border-radius: 8px; background: #ff7d7d; color: #321313; font-weight: 800; cursor: pointer;
`
export function BoardDrawer({ boards, activeBoardId, onSelect, onCreate, onDelete, onClose }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [boardToDelete, setBoardToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  async function submit(event) {
    event.preventDefault()
    if (!name.trim()) return
    await onCreate({ name: name.trim(), description })
    setName('')
    setDescription('')
  }

  async function confirmDelete() {
    if (!boardToDelete) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await onDelete(boardToDelete.id)
      setBoardToDelete(null)
    } catch (error) {
      setDeleteError(error.message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Backdrop onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <Drawer role="dialog" aria-modal="true" aria-label="Quadros Kanban">
        <Header>
          <Title>Meus quadros</Title>
          <CloseButton type="button" aria-label="Fechar" onClick={onClose}>×</CloseButton>
        </Header>
        <BoardList>
          {boards.map((board) => (
            <BoardItem key={board.id} $active={board.id === activeBoardId}>
              <BoardSelect
                type="button"
                onClick={() => {
                  onSelect(board.id)
                  onClose()
                }}
              >
                <BoardName>
                  {board.name}
                  {board.description && <BoardDescription>{board.description}</BoardDescription>}
                </BoardName>
                <Count>{board.research_count || 0}</Count>
              </BoardSelect>
              <DeleteButton
                type="button"
                aria-label={`Excluir quadro ${board.name}`}
                onClick={() => {
                  setDeleteError(null)
                  setBoardToDelete(board)
                }}
              >
                ×
              </DeleteButton>
            </BoardItem>
          ))}
        </BoardList>
        <CreateForm onSubmit={submit}>
          <Title>Novo quadro</Title>
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Nome do quadro"
            required
          />
          <Input
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Descrição opcional"
          />
          <CreateButton type="submit">+ Criar quadro</CreateButton>
        </CreateForm>
      </Drawer>
      {boardToDelete && (
        <ConfirmationBackdrop
          onMouseDown={(event) => event.target === event.currentTarget && setBoardToDelete(null)}
        >
          <Confirmation role="alertdialog" aria-modal="true" aria-labelledby="delete-board-title">
            <Title id="delete-board-title">Excluir quadro?</Title>
            <ConfirmationText>
              O quadro <strong>{boardToDelete.name}</strong> e tudo o que está nele (pesquisas, mapas mentais, notas e dossiês) serão excluídos permanentemente.
            </ConfirmationText>
            {deleteError && <ConfirmationError role="alert">{deleteError}</ConfirmationError>}
            <ConfirmationActions>
              <CancelButton type="button" onClick={() => setBoardToDelete(null)}>Cancelar</CancelButton>
              <ConfirmDeleteButton type="button" disabled={deleting} onClick={confirmDelete}>
                {deleting ? 'Excluindo...' : 'Excluir quadro'}
              </ConfirmDeleteButton>
            </ConfirmationActions>
          </Confirmation>
        </ConfirmationBackdrop>
      )}
    </Backdrop>
  )
}
