import { useEffect, useRef } from 'react'
import styled from 'styled-components'

const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 40;
  background: rgba(3, 5, 8, 0.42);
`
const Panel = styled.aside`
  width: min(420px, calc(100vw - 96px)); height: 100%;
  margin-left: 72px; padding: 22px;
  background: rgba(16, 20, 28, 0.94);
  backdrop-filter: blur(18px);
  border-right: 1px solid #29303a;
  box-shadow: 24px 0 70px rgba(0, 0, 0, 0.38);
  @media (max-width: 620px) { width: 100%; margin-left: 0; }
`
const Header = styled.header`
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 16px;
`
const Title = styled.h2` margin: 0; font-size: 16px; `
const CloseButton = styled.button`
  width: 32px; height: 32px; border: 1px solid #303844;
  border-radius: 7px; background: #171c25; color: #9da7b5; cursor: pointer;
`
const SearchInput = styled.input`
  width: 100%; height: 44px; margin-bottom: 14px;
  border: 1px solid #303844; border-radius: 8px;
  background: #0d1016; color: #edf2f7; padding: 0 12px; outline: none;
  &:focus { border-color: #45f0b8; box-shadow: 0 0 0 3px rgba(69, 240, 184, 0.08); }
`
const Results = styled.div` display: grid; gap: 8px; `
const Result = styled.button`
  width: 100%; padding: 12px;
  border: 1px solid #252b35; border-radius: 8px;
  background: #151922; color: #dfe6ef; text-align: left; cursor: pointer;
`
const ResultTitle = styled.strong`
  display: block; margin-bottom: 5px; font-size: 13px;
`
const ResultDescription = styled.span`
  color: #838e9d; font-size: 12px;
`
const Empty = styled.p` color: #7f8998; font-size: 13px; `

export function SearchPanel({ researches, query, onQueryChange, onOpenCard, onClose }) {
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <Backdrop onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <Panel role="dialog" aria-modal="true" aria-label="Buscar pesquisas">
        <Header>
          <Title>Buscar pesquisas</Title>
          <CloseButton type="button" aria-label="Fechar" onClick={onClose}>×</CloseButton>
        </Header>
        <SearchInput
          ref={inputRef}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Título, descrição, responsável ou tag"
        />
        <Results>
          {researches.length === 0 ? (
            <Empty>Nenhuma pesquisa encontrada.</Empty>
          ) : researches.map((research) => (
            <Result
              type="button"
              key={research.id}
              onClick={() => {
                onOpenCard(research)
                onClose()
              }}
            >
              <ResultTitle>{research.title}</ResultTitle>
              <ResultDescription>{research.description || 'Sem descrição'}</ResultDescription>
            </Result>
          ))}
        </Results>
      </Panel>
    </Backdrop>
  )
}
