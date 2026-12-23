import { useState } from 'react'
import styled from 'styled-components'
import { useDossiers } from '../../hooks/useDossiers'
import { groupBySection, progressOf } from '../../constants/dossiers'
import { Gallery } from './Gallery'
import { Reader } from './Reader'
import { Trail } from './Trail'
import { Button, Muted, Panel, ProgressRing } from './styles'

const Header = styled(Panel)`
  display: flex; flex-wrap: wrap; align-items: center; gap: 16px; padding: 16px 18px; margin-bottom: 22px;
  h2 { margin: 0 0 4px; font-size: 20px; }
  > div:first-of-type + div { flex: 1; min-width: 180px; }
`
const Actions = styled.span` display: flex; flex-wrap: wrap; gap: 8px; `
const ErrorText = styled.p` color: #ff7d7d; font-size: 13px; `

export function DossierView({ boardId }) {
  const { dossiers, loading, error, add, update, remove } = useDossiers(boardId)
  const [openId, setOpenId] = useState(null)
  const [reading, setReading] = useState(null)

  const dossier = dossiers.find((item) => item.id === openId && item.boardId === boardId)

  if (loading) return <Muted>Carregando dossiês...</Muted>

  if (!dossier) {
    return (
      <>
        {error && <ErrorText role="alert">{error}</ErrorText>}
        <Gallery dossiers={dossiers} onOpen={setOpenId} onCreate={add} />
      </>
    )
  }

  // A leitura segue a mesma ordem da trilha: por seção.
  const ordered = groupBySection(dossier.blocks).flatMap((section) => section.items)
  const position = ordered.findIndex((block) => block.id === reading?.id)
  const progress = progressOf(dossier.blocks)
  const next = ordered.find((block) => block.status !== 'done')
  const setBlocks = (blocks) => update({ ...dossier, blocks })

  function addBlock() {
    const block = {
      id: crypto.randomUUID(),
      section: ordered.at(-1)?.section || 'Geral',
      type: 'concept',
      title: 'Novo cartão',
      content: '',
      status: 'new',
    }
    setBlocks([...dossier.blocks, block])
    setReading({ id: block.id, editing: true })
  }

  return (
    <>
      {error && <ErrorText role="alert">{error}</ErrorText>}
      <Header>
        <ProgressRing percent={progress.percent} size={72} />
        <div>
          <h2>{dossier.name}</h2>
          <Muted>{progress.done} de {progress.total} cartões absorvidos</Muted>
        </div>
        <Actions>
          <Button type="button" onClick={() => setOpenId(null)}>← Todos os dossiês</Button>
          <Button
            type="button"
            $danger
            onClick={() => {
              if (window.confirm(`Excluir o dossiê "${dossier.name}" e todos os cartões?`)) remove(dossier.id)
            }}
          >
            Excluir
          </Button>
          <Button type="button" onClick={addBlock}>+ Cartão</Button>
          {next && <Button type="button" $primary onClick={() => setReading({ id: next.id })}>▶ Continuar estudo</Button>}
        </Actions>
      </Header>

      {dossier.blocks.length
        ? <Trail blocks={dossier.blocks} onOpen={(id) => setReading({ id })} />
        : <Muted>Trilha vazia. Use "+ Cartão" para começar.</Muted>}

      {position >= 0 && (
        <Reader
          key={reading.id}
          block={ordered[position]}
          position={position}
          total={ordered.length}
          sections={groupBySection(dossier.blocks).map((section) => section.name)}
          startEditing={reading.editing}
          onChange={(changed) => setBlocks(dossier.blocks.map((block) => (block.id === changed.id ? changed : block)))}
          onDelete={() => {
            if (!window.confirm('Excluir este cartão?')) return
            setBlocks(dossier.blocks.filter((block) => block.id !== reading.id))
            setReading(null)
          }}
          onStep={(delta) => {
            const target = ordered[position + delta]
            if (target) setReading({ id: target.id })
          }}
          onClose={() => setReading(null)}
        />
      )}
    </>
  )
}
