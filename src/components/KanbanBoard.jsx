import { useState } from 'react'
import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { KANBAN_COLUMNS } from '../constants/columns'
import {
  Board,
  Card,
  CardFooter,
  CardText,
  CardTitle,
  Column,
  ColumnHeader,
  ColumnTitle,
  Count,
  Dot,
  DeleteCardButton,
} from '../styles/kanbanStyles'
import { ChipAvatar, ChipAvatarGroup, ChipProgress, ChipProgressFill, ChipStatus } from '../styles/chipStyles'

function initials(name = '') {
  return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
}

function ResearchCard({ card, overlay = false, onOpen, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `research-${card.id}`,
    data: { card, status: card.status },
    disabled: overlay,
  })
  const statusTone = card.status === 'done'
    ? 'success'
    : card.status === 'review'
      ? 'warning'
      : 'info'
  const statusLabel = card.status === 'done'
    ? 'Concluído'
    : card.status === 'review'
      ? 'Em revisão'
      : card.status === 'progress'
        ? 'Em andamento'
        : 'Backlog'
  const progress = card.status === 'done'
    ? 100
    : card.status === 'review'
      ? 72
      : card.status === 'progress'
        ? 48
        : 18

  return (
    <Card
      ref={overlay ? undefined : setNodeRef}
      style={overlay ? undefined : { transform: CSS.Translate.toString(transform) }}
      $dragging={isDragging}
      $isOverlay={overlay}
      onClick={() => !overlay && !isDragging && onOpen(card)}
      {...(overlay ? {} : attributes)}
      {...(overlay ? {} : listeners)}
    >
      <ChipStatus $tone={statusTone}>{statusLabel}</ChipStatus>
      <CardTitle>{card.title}</CardTitle>
      <CardText>{card.description}</CardText>
      <CardFooter>
        <ChipAvatarGroup>
          <ChipAvatar>{initials(card.assignee)}</ChipAvatar>
        </ChipAvatarGroup>
        {card.status === 'done' ? (
          <DeleteCardButton
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation()
              onDelete?.(card)
            }}
          >
            Excluir
          </DeleteCardButton>
        ) : (
          <ChipProgress style={{ width: 76 }} aria-label={`Progresso ${progress}%`}>
            <ChipProgressFill $progress={progress} />
          </ChipProgress>
        )}
      </CardFooter>
    </Card>
  )
}

function BoardColumn({ column, cards, onOpen, onDelete, suppressClick }) {
  const { isOver, setNodeRef } = useDroppable({
    id: `column-${column.id}`,
    data: { status: column.id },
  })

  return (
    <Column ref={setNodeRef} $isOver={isOver}>
      <ColumnHeader>
        <ColumnTitle><Dot $color={column.color} />{column.label}</ColumnTitle>
        <Count>{cards.length}</Count>
      </ColumnHeader>
      {cards.map((card) => (
        <ResearchCard
          key={card.id}
          card={card}
          onOpen={(selected) => !suppressClick.current && onOpen(selected)}
          onDelete={onDelete}
        />
      ))}
    </Column>
  )
}

export function KanbanBoard({ researches, onOpen, onMove, onDelete }) {
  const [activeCard, setActiveCard] = useState(null)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 8 } }),
    useSensor(KeyboardSensor),
  )

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={(event) => {
        setActiveCard(researches.find((research) => `research-${research.id}` === event.active.id) || null)
      }}
      onDragEnd={(event) => {
        setActiveCard(null)
        const cardId = Number(String(event.active.id).replace('research-', ''))
        const nextStatus = event.over?.data.current?.status
        if (nextStatus) onMove(cardId, nextStatus)
      }}
      onDragCancel={() => setActiveCard(null)}
    >
      <Board>
        {KANBAN_COLUMNS.map((column) => (
          <BoardColumn
            key={column.id}
            column={column}
            cards={researches.filter((research) => research.status === column.id)}
            onOpen={onOpen}
            onDelete={onDelete}
            suppressClick={{ current: false }}
          />
        ))}
      </Board>
      <DragOverlay>
        {activeCard ? <ResearchCard card={activeCard} overlay /> : null}
      </DragOverlay>
    </DndContext>
  )
}
