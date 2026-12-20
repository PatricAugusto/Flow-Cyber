import { Toolbar, ToolButton } from '../../styles/mindMapStyles'

export function MindMapToolbar({ connecting, connectionSource, onAddNode, onToggleConnection }) {
  return (
    <Toolbar>
      <ToolButton type="button" $active onClick={onAddNode}>+ Ideia</ToolButton>
      <ToolButton type="button" $active={connecting} onClick={onToggleConnection}>
        {connecting
          ? connectionSource ? 'Selecionar destino' : 'Selecionar origem'
          : '↗ Conectar'}
      </ToolButton>
    </Toolbar>
  )
}
