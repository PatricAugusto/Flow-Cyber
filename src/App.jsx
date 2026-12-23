import { useEffect, useMemo, useState } from 'react'
import { GlobalStyle } from './styles/globalStyles'
import { KanbanBoard } from './components/KanbanBoard'
import { KanbanFilters } from './components/KanbanFilters'
import { EMPTY_FILTERS, filterResearches } from './utils/researchFilters'
import { ResearchModal } from './components/ResearchModal'
import { useResearches } from './hooks/useResearches'
import { useBoards } from './hooks/useBoards'
import { BoardDrawer } from './components/BoardDrawer'
import { SearchPanel } from './components/SearchPanel'
import { NotificationPanel } from './components/NotificationPanel'
import { FluidBackground } from './components/FluidBackground'
import { MindMap } from './components/MindMap'
import { NotesBoard } from './components/NotesBoard'
import { DossierView } from './components/dossier/DossierView'
import {
  AddButton,
  Avatar,
  Brand,
  Content,
  ErrorMessage,
  NavButton,
  NavLabel,
  NotificationBadge,
  Shell,
  Shield,
  SideActions,
  SideNav,
  Subtitle,
  Title,
  TitleRow,
} from './styles/appStyles'

export default function App({ onLogout }) {
  const [modalCard, setModalCard] = useState(undefined)
  const [modalOpen, setModalOpen] = useState(false)
  const [activeView, setActiveView] = useState('kanban')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [boardFilters, setBoardFilters] = useState({ boardId: null, values: EMPTY_FILTERS })
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Pesquisas prontas para acompanhamento',
      message: 'Cards de prioridade alta podem exigir atenção.',
      read: false,
    },
  ])
  const { boards, activeBoardId, setActiveBoardId, addBoard, removeBoard, loading: boardsLoading, error: boardsError } = useBoards()
  const { researches, loading, error, addResearch, editResearch, moveResearch, removeResearch } = useResearches(activeBoardId)

  const filteredResearches = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return researches

    return researches.filter((research) =>
      [research.title, research.description, research.assignee, ...(research.tags || [])]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [researches, searchQuery])

  // Os filtros valem só para o quadro em que foram escolhidos.
  const filters = boardFilters.boardId === activeBoardId ? boardFilters.values : EMPTY_FILTERS
  const visibleResearches = filterResearches(researches, filters)

  function changeFilter(key, value) {
    setBoardFilters({ boardId: activeBoardId, values: { ...filters, [key]: value } })
  }

  const unreadCount = notifications.filter((notification) => !notification.read).length

  useEffect(() => {
    function openSearchShortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
        setNotificationsOpen(false)
        setDrawerOpen(false)
      }
    }
    window.addEventListener('keydown', openSearchShortcut)
    return () => window.removeEventListener('keydown', openSearchShortcut)
  }, [])

  function openCreateModal() {
    setModalCard(undefined)
    setModalOpen(true)
  }

  function openEditModal(card) {
    setModalCard(card)
    setModalOpen(true)
  }

  async function saveResearch(payload) {
    if (modalCard) {
      await editResearch(modalCard.id, payload)
      addNotification('Pesquisa atualizada', `${payload.title} foi atualizado.`)
      return
    }
    await addResearch({ ...payload, board_id: activeBoardId })
    addNotification('Nova pesquisa criada', `${payload.title} foi adicionada ao quadro.`)
  }

  function addNotification(title, message) {
    setNotifications((current) => [
      {
        id: Date.now(),
        title,
        message,
        read: false,
      },
      ...current,
    ])
  }

  async function handleMove(cardId, status) {
    const card = researches.find((research) => research.id === cardId)
    await moveResearch(cardId, status)
    if (card) {
      addNotification('Status atualizado', `${card.title} foi movida para outra etapa.`)
    }
  }

  function markNotificationRead(id) {
    setNotifications((current) => current.map((notification) =>
      notification.id === id ? { ...notification, read: true } : notification,
    ))
  }

  function markAllNotificationsRead() {
    setNotifications((current) => current.map((notification) => ({
      ...notification,
      read: true,
    })))
  }

  return (
    <>
      <GlobalStyle />
      <FluidBackground />
      <Shell>
        <SideNav aria-label="Navegação principal">
          <Brand><Shield title="Flow Cyber">F</Shield></Brand>
          <SideActions>
            <NavButton
              type="button"
              aria-label="Kanban"
              aria-pressed={activeView === 'kanban'}
              onClick={() => setActiveView('kanban')}
            >
              ▦
              <NavLabel>Kanban</NavLabel>
            </NavButton>
            <NavButton
              type="button"
              onClick={() => {
                setDrawerOpen(true)
                setSearchOpen(false)
                setNotificationsOpen(false)
              }}
              aria-label="Trocar de quadro"
            >
              ☰
              <NavLabel>Trocar quadro</NavLabel>
            </NavButton>
            <NavButton
              type="button"
              aria-label="Mapa mental"
              aria-pressed={activeView === 'mindmap'}
              onClick={() => setActiveView('mindmap')}
            >
              ◇
              <NavLabel>Mapa mental</NavLabel>
            </NavButton>
            <NavButton
              type="button"
              aria-label="Dossiês"
              aria-pressed={activeView === 'dossiers'}
              onClick={() => setActiveView('dossiers')}
            >
              ❖
              <NavLabel>Dossiês</NavLabel>
            </NavButton>
            <NavButton
              type="button"
              aria-label="Bloco de notas"
              aria-pressed={activeView === 'notes'}
              onClick={() => setActiveView('notes')}
            >
              □
              <NavLabel>Notas</NavLabel>
            </NavButton>
            <NavButton
              type="button"
              aria-label="Buscar"
              onClick={() => {
                setSearchOpen(true)
                setNotificationsOpen(false)
                setDrawerOpen(false)
              }}
            >
              ⌕
              <NavLabel>Buscar</NavLabel>
            </NavButton>
            <NavButton
              type="button"
              aria-label="Notificações"
              onClick={() => {
                setNotificationsOpen(true)
                setSearchOpen(false)
                setDrawerOpen(false)
              }}
            >
              ◦
              {unreadCount > 0 && <NotificationBadge>{unreadCount > 99 ? '99+' : unreadCount}</NotificationBadge>}
              <NavLabel>Notificações</NavLabel>
            </NavButton>
            <NavButton type="button" aria-label="Sair" onClick={onLogout}>
              ⏻
              <NavLabel>Sair</NavLabel>
            </NavButton>
          </SideActions>
          <Avatar title="Workspace pessoal">P</Avatar>
        </SideNav>
        <Content>
          <TitleRow>
            <div>
              <Title>
                {activeView === 'kanban'
                  ? 'Pesquisas'
                  : activeView === 'mindmap'
                    ? 'Mapa mental'
                    : activeView === 'dossiers'
                      ? 'Dossiês'
                      : 'Bloco de notas'}
              </Title>
              <Subtitle>
                {boards.find((board) => board.id === activeBoardId)?.name || 'Organize e acompanhe as iniciativas de cibersegurança.'}
              </Subtitle>
            </div>
            {activeView === 'kanban' && (
              <AddButton type="button" onClick={openCreateModal}>+ Nova pesquisa</AddButton>
            )}
          </TitleRow>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          {boardsError && <ErrorMessage>{boardsError}</ErrorMessage>}
          {boardsLoading || (activeView === 'kanban' && loading) ? (
            <Subtitle>Carregando pesquisas...</Subtitle>
          ) : activeView === 'mindmap' ? (
            <MindMap boardId={activeBoardId} />
          ) : activeView === 'dossiers' ? (
            <DossierView key={activeBoardId} boardId={activeBoardId} />
          ) : activeView === 'notes' ? (
            <NotesBoard boardId={activeBoardId} />
          ) : (
            <>
              <KanbanFilters
                researches={researches}
                filters={filters}
                visibleCount={visibleResearches.length}
                onChange={changeFilter}
                onClear={() => setBoardFilters({ boardId: activeBoardId, values: EMPTY_FILTERS })}
              />
              <KanbanBoard
                researches={visibleResearches}
                onOpen={openEditModal}
                onMove={handleMove}
                onDelete={async (card) => {
                  if (!window.confirm(`Excluir a pesquisa "${card.title}"?`)) return
                  await removeResearch(card.id)
                  addNotification('Pesquisa excluída', `${card.title} foi removida do quadro.`)
                }}
              />
            </>
          )}
        </Content>
        {modalOpen && (
          <ResearchModal
            card={modalCard}
            onClose={() => setModalOpen(false)}
            onSave={saveResearch}
          />
        )}
        {drawerOpen && (
          <BoardDrawer
            boards={boards}
            activeBoardId={activeBoardId}
            onSelect={(boardId) => {
              setActiveBoardId(boardId)
              setActiveView('kanban')
            }}
            onCreate={addBoard}
            onDelete={removeBoard}
            onClose={() => setDrawerOpen(false)}
          />
        )}
        {searchOpen && (
          <SearchPanel
            researches={filteredResearches}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onOpenCard={openEditModal}
            onClose={() => setSearchOpen(false)}
          />
        )}
        {notificationsOpen && (
          <NotificationPanel
            notifications={notifications}
            onMarkRead={markNotificationRead}
            onMarkAllRead={markAllNotificationsRead}
            onClose={() => setNotificationsOpen(false)}
          />
        )}
      </Shell>
    </>
  )
}

