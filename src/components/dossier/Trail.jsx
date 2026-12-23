import styled from 'styled-components'
import { BLOCK_TYPES, STATUS, groupBySection, progressOf } from '../../constants/dossiers'
import { Muted } from './styles'

const Sections = styled.ol` list-style: none; margin: 0; padding: 0; `
const Section = styled.li`
  position: relative; padding: 0 0 26px 54px;
  &::before {
    content: ''; position: absolute; left: 17px; top: 36px; bottom: 0; width: 2px;
    background: linear-gradient(#45f0b8, rgba(139, 124, 255, 0.35));
  }
  &:last-child::before { display: none; }
  @media (max-width: 620px) { padding-left: 46px; }
`
const Station = styled.span`
  position: absolute; left: 0; top: 0; width: 36px; height: 36px;
  display: grid; place-items: center; border-radius: 50%; font-size: 13px; font-weight: 900;
  border: 2px solid ${(p) => p.$done ? '#3ddc97' : '#303844'};
  background: ${(p) => p.$done ? '#3ddc97' : '#10141c'};
  color: ${(p) => p.$done ? '#092016' : '#bdc5cf'};
`
const Title = styled.h3`
  display: flex; align-items: baseline; gap: 10px; margin: 0 0 12px; padding-top: 8px; font-size: 15px;
`
const Cards = styled.div`
  display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
`
const Card = styled.button`
  display: flex; flex-direction: column; gap: 10px; min-height: 140px; padding: 14px;
  text-align: left; cursor: pointer; color: #edf2f7; border-radius: 12px;
  border: 1px solid ${(p) => p.$color}40; border-top: 3px solid ${(p) => p.$color};
  background: linear-gradient(160deg, ${(p) => p.$color}14, rgba(16, 20, 28, 0.92) 55%);
  transition: transform 160ms ease, box-shadow 160ms ease;
  &:hover { transform: translateY(-3px); box-shadow: 0 14px 34px ${(p) => p.$color}22; }
  strong { font-size: 14px; }
`
const Type = styled.span`
  display: flex; align-items: center; justify-content: space-between;
  color: ${(p) => p.$color}; font-size: 11px; font-weight: 800; text-transform: uppercase;
`
const Preview = styled.p`
  flex: 1; margin: 0; color: #98a2b3; font-size: 12px; line-height: 1.5; white-space: pre-wrap;
  overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;
  font-style: ${(p) => p.$empty ? 'italic' : 'normal'};
`
const State = styled.span`
  display: flex; align-items: center; gap: 6px; font-size: 11px; color: ${(p) => p.$color};
  &::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
`

export function Trail({ blocks, onOpen }) {
  return (
    <Sections>
      {groupBySection(blocks).map((section, index) => {
        const progress = progressOf(section.items)
        const complete = progress.done === progress.total
        return (
          <Section key={section.name}>
            <Station $done={complete} aria-hidden="true">{complete ? '✓' : index + 1}</Station>
            <Title>{section.name}<Muted>{progress.done}/{progress.total}</Muted></Title>
            <Cards>
              {section.items.map((block) => {
                const type = BLOCK_TYPES[block.type] || BLOCK_TYPES.concept
                const status = STATUS[block.status] || STATUS.new
                return (
                  <Card key={block.id} type="button" $color={type.color} onClick={() => onOpen(block.id)}>
                    <Type $color={type.color}><span>{type.label}</span><span aria-hidden="true">{type.icon}</span></Type>
                    <strong>{block.title}</strong>
                    <Preview $empty={!block.content}>{block.content || block.hint || 'Sem conteúdo ainda.'}</Preview>
                    <State $color={status.color}>{status.label}</State>
                  </Card>
                )
              })}
            </Cards>
          </Section>
        )
      })}
    </Sections>
  )
}
