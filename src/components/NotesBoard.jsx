import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { createNote, deleteNote, getNotes, updateNote } from '../services/noteApi'

const colors = {
  yellow: { bg: '#F4D35E', text: '#2D270D', border: '#FFE995' },
  mint: { bg: '#73D6B1', text: '#10261E', border: '#A0EDCF' },
  blue: { bg: '#78A9F8', text: '#10213D', border: '#A9C7FF' },
  pink: { bg: '#E89AB8', text: '#3B1725', border: '#F4BED3' },
  violet: { bg: '#AA9AF2', text: '#21194A', border: '#CBC1FF' },
}

const Board = styled.div`
  min-height: 620px;
  padding: 22px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 12px;
  background:
    radial-gradient(circle at 20% 20%, rgba(69, 240, 184, 0.035), transparent 24%),
    ${({ theme }) => theme.colors.bg.surface};
`

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
`

const Heading = styled.div`
  h2 { margin: 0 0 4px; font-size: 16px; }
  p { margin: 0; color: ${({ theme }) => theme.colors.text.secondary}; font-size: 12px; }
`

const AddButton = styled.button`
  height: 40px;
  padding: 0 14px;
  border: 1px solid ${({ theme }) => theme.colors.cyan.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.cyan.tint};
  color: ${({ theme }) => theme.colors.cyan[300]};
  font-weight: 800;
  cursor: pointer;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  align-items: start;
  gap: 18px;
`

const Note = styled.article`
  position: relative;
  min-height: 210px;
  padding: 16px;
  border: 1px solid ${(p) => colors[p.$color]?.border || colors.yellow.border};
  border-radius: 4px 4px 12px 4px;
  background: ${(p) => colors[p.$color]?.bg || colors.yellow.bg};
  color: ${(p) => colors[p.$color]?.text || colors.yellow.text};
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.22);
  transform: rotate(${(p) => p.$tilt}deg);
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    transform: rotate(0deg) translateY(-3px);
    box-shadow: 0 18px 38px rgba(0, 0, 0, 0.28);
  }
`

const NoteActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`

const ColorList = styled.div`
  display: flex;
  gap: 5px;
`

const ColorButton = styled.button`
  width: 13px;
  height: 13px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, 0.25);
  border-radius: 50%;
  background: ${(p) => colors[p.$color]?.bg};
  cursor: pointer;
  box-shadow: ${(p) => p.$active ? '0 0 0 2px rgba(255, 255, 255, 0.75)' : 'none'};
`

const DeleteButton = styled.button`
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.12);
  color: inherit;
  cursor: pointer;
  font-size: 17px;
  line-height: 1;
`

const TitleInput = styled.input`
  width: 100%;
  margin-bottom: 8px;
  border: 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.16);
  background: transparent;
  color: inherit;
  padding: 5px 0 7px;
  font-size: 14px;
  font-weight: 850;
  outline: none;
`

const ContentInput = styled.textarea`
  width: 100%;
  min-height: 120px;
  resize: vertical;
  border: 0;
  background: transparent;
  color: inherit;
  padding: 4px 0;
  font-size: 13px;
  line-height: 1.55;
  outline: none;

  &::placeholder { color: rgba(0, 0, 0, 0.48); }
`

const Empty = styled.p`
  grid-column: 1 / -1;
  margin: 30px 0;
  color: ${({ theme }) => theme.colors.text.secondary};
  text-align: center;
`

export function NotesBoard({ boardId }) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!boardId) return
    setLoading(true)
    getNotes(boardId)
      .then(setNotes)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [boardId])

  async function addNote() {
    try {
      const note = await createNote({ boardId, title: 'Nova anotação', content: '', color: 'yellow' })
      setNotes((current) => [note, ...current])
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function saveNote(id, payload) {
    setNotes((current) => current.map((note) =>
      note.id === id ? { ...note, ...payload } : note,
    ))
    try {
      await updateNote(id, payload)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function removeNote(id) {
    try {
      await deleteNote(id)
      setNotes((current) => current.filter((note) => note.id !== id))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <Board>
      <Header>
        <Heading>
          <h2>Notas rápidas</h2>
          <p>Anotações pontuais vinculadas ao quadro ativo.</p>
        </Heading>
        <AddButton type="button" onClick={addNote}>+ Nova nota</AddButton>
      </Header>
      {error && <Empty>{error}</Empty>}
      {loading ? (
        <Empty>Carregando notas...</Empty>
      ) : (
        <Grid>
          {notes.length === 0 ? (
            <Empty>Nenhuma anotação ainda. Crie sua primeira nota.</Empty>
          ) : notes.map((note, index) => (
            <Note key={note.id} $color={note.color || 'yellow'} $tilt={(index % 3 - 1) * 0.45}>
              <NoteActions>
                <ColorList aria-label="Cor da nota">
                  {Object.keys(colors).map((color) => (
                    <ColorButton
                      key={color}
                      type="button"
                      $color={color}
                      $active={(note.color || 'yellow') === color}
                      aria-label={`Usar cor ${color}`}
                      onClick={() => saveNote(note.id, { color })}
                    />
                  ))}
                </ColorList>
                <DeleteButton
                  type="button"
                  aria-label={`Excluir nota ${note.title || ''}`}
                  onClick={() => removeNote(note.id)}
                >
                  ×
                </DeleteButton>
              </NoteActions>
              <TitleInput
                value={note.title || ''}
                placeholder="Título"
                onChange={(event) => setNotes((current) => current.map((item) =>
                  item.id === note.id ? { ...item, title: event.target.value } : item,
                ))}
                onBlur={(event) => saveNote(note.id, { title: event.target.value })}
              />
              <ContentInput
                value={note.content || ''}
                placeholder="Escreva sua anotação..."
                onChange={(event) => setNotes((current) => current.map((item) =>
                  item.id === note.id ? { ...item, content: event.target.value } : item,
                ))}
                onBlur={(event) => saveNote(note.id, { content: event.target.value })}
              />
            </Note>
          ))}
        </Grid>
      )}
    </Board>
  )
}
