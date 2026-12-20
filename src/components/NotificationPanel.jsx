import { useEffect } from 'react'
import styled from 'styled-components'

const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 40;
  background: rgba(3, 5, 8, 0.42);
`
const Panel = styled.aside`
  width: min(380px, calc(100vw - 96px)); height: 100%;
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
const Actions = styled.div` display: flex; align-items: center; gap: 8px; `
const TextButton = styled.button`
  border: 0; background: transparent; color: #45f0b8;
  font-size: 11px; font-weight: 800; cursor: pointer;
`
const CloseButton = styled.button`
  width: 32px; height: 32px; border: 1px solid #303844;
  border-radius: 7px; background: #171c25; color: #9da7b5; cursor: pointer;
`
const List = styled.div` display: grid; gap: 8px; `
const Item = styled.button`
  width: 100%; padding: 12px;
  border: 1px solid ${(p) => p.$read ? '#252b35' : 'rgba(69, 240, 184, 0.28)'};
  border-radius: 8px;
  background: ${(p) => p.$read ? '#151922' : 'rgba(69, 240, 184, 0.055)'};
  color: #dfe6ef; text-align: left; cursor: pointer;
`
const ItemTitle = styled.strong`
  display: block; margin-bottom: 5px; font-size: 13px;
`
const ItemMeta = styled.span`
  color: #838e9d; font-size: 11px;
`
const Empty = styled.p` color: #7f8998; font-size: 13px; `

export function NotificationPanel({ notifications, onMarkRead, onMarkAllRead, onClose }) {
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <Backdrop onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <Panel role="dialog" aria-modal="true" aria-label="Notificações">
        <Header>
          <Title>Notificações</Title>
          <Actions>
            {notifications.some((notification) => !notification.read) && (
              <TextButton type="button" onClick={onMarkAllRead}>Marcar tudo como lido</TextButton>
            )}
            <CloseButton type="button" aria-label="Fechar" onClick={onClose}>×</CloseButton>
          </Actions>
        </Header>
        <List>
          {notifications.length === 0 ? (
            <Empty>Não há notificações.</Empty>
          ) : notifications.map((notification) => (
            <Item
              type="button"
              key={notification.id}
              $read={notification.read}
              onClick={() => onMarkRead(notification.id)}
            >
              <ItemTitle>{notification.title}</ItemTitle>
              <ItemMeta>{notification.message}</ItemMeta>
            </Item>
          ))}
        </List>
      </Panel>
    </Backdrop>
  )
}
