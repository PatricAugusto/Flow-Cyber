import { useState } from 'react'
import styled from 'styled-components'
import { BLOCK_TYPES, TEMPLATES, createBlocks, progressOf } from '../../constants/dossiers'
import { Button, Input, Muted, Panel, ProgressRing } from './styles'

const Grid = styled.div`
  display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
`
const DossierCard = styled.button`
  display: grid; gap: 14px; padding: 18px; text-align: left; cursor: pointer; color: #edf2f7;
  border: 1px solid #252b35; border-radius: 14px; background: rgba(16, 20, 28, 0.86);
  transition: transform 160ms ease, border-color 160ms ease;
  &:hover { transform: translateY(-3px); border-color: rgba(69, 240, 184, 0.45); }
`
const Top = styled.div`
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  strong { font-size: 16px; display: block; margin-bottom: 4px; }
`
// Uma barra por cartão, na cor do tipo; acesa quando absorvido.
const Fingerprint = styled.div`
  display: flex; gap: 3px; height: 22px;
  i { flex: 1; max-width: 26px; border-radius: 3px; }
`
const Heading = styled.h2` margin: 28px 0 12px; font-size: 14px; color: #bdc5cf; `
const TemplateCard = styled.button`
  display: grid; grid-template-columns: auto 1fr; gap: 12px; align-items: start;
  padding: 16px; text-align: left; cursor: pointer; color: #dfe6ef;
  border: 1px dashed ${(p) => p.$selected ? '#45f0b8' : '#303844'}; border-radius: 12px;
  background: ${(p) => p.$selected ? 'rgba(69, 240, 184, 0.08)' : 'rgba(16, 20, 28, 0.6)'};
  strong { display: block; font-size: 13px; margin-bottom: 4px; }
`
const Icon = styled.span`
  width: 34px; height: 34px; display: grid; place-items: center; border-radius: 9px;
  background: #172119; color: #45f0b8; font-weight: 900;
`
const CreateForm = styled(Panel).attrs({ as: 'form' })`
  display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; padding: 14px;
  input { flex: 1; min-width: 200px; width: auto; }
`

export function Gallery({ dossiers, onOpen, onCreate }) {
  const [template, setTemplate] = useState(null)
  const [name, setName] = useState('')
  const [creating, setCreating] = useState(false)

  async function submit(event) {
    event.preventDefault()
    if (!name.trim()) return
    setCreating(true)
    const created = await onCreate({ name: name.trim(), template: template.id, blocks: createBlocks(template) })
    setCreating(false)
    if (!created) return
    setTemplate(null)
    setName('')
    onOpen(created.id)
  }

  return (
    <>
      {dossiers.length > 0 && (
        <Grid>
          {dossiers.map((dossier) => {
            const progress = progressOf(dossier.blocks)
            return (
              <DossierCard key={dossier.id} type="button" onClick={() => onOpen(dossier.id)}>
                <Top>
                  <div>
                    <strong>{dossier.name}</strong>
                    <Muted>{progress.done} de {progress.total} cartões absorvidos</Muted>
                  </div>
                  <ProgressRing percent={progress.percent} />
                </Top>
                <Fingerprint aria-hidden="true">
                  {dossier.blocks.map((block) => (
                    <i
                      key={block.id}
                      style={{ background: BLOCK_TYPES[block.type]?.color, opacity: block.status === 'done' ? 1 : 0.22 }}
                    />
                  ))}
                </Fingerprint>
              </DossierCard>
            )
          })}
        </Grid>
      )}

      <Heading>{dossiers.length ? 'Novo dossiê' : 'Escolha um modelo para começar'}</Heading>
      <Grid>
        {TEMPLATES.map((item) => (
          <TemplateCard
            key={item.id}
            type="button"
            $selected={template?.id === item.id}
            aria-pressed={template?.id === item.id}
            onClick={() => setTemplate(item)}
          >
            <Icon aria-hidden="true">{item.icon}</Icon>
            <span>
              <strong>{item.name}</strong>
              <Muted>{item.description}</Muted>
            </span>
          </TemplateCard>
        ))}
      </Grid>
      {template && (
        <CreateForm onSubmit={submit}>
          <Input
            key={template.id}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={`Nome do dossiê (${template.name})`}
            autoFocus
            required
          />
          <Button $primary type="submit" disabled={creating}>{creating ? 'Criando...' : 'Criar dossiê'}</Button>
        </CreateForm>
      )}
    </>
  )
}
