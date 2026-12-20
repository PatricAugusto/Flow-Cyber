import {
  MapNameInput,
  MapSelect,
  MapSwitcher,
  ToolButton,
} from '../../styles/mindMapStyles'
import { useState } from 'react'
import {
  CancelButton,
  ConfirmButton,
  DeleteActions,
  DeleteBackdrop,
  DeleteDialog,
  DeleteText,
  DeleteTitle,
} from '../../styles/mindMapDeleteStyles'

export function MindMapMapSwitcher({
  maps,
  activeMapId,
  onSelect,
  newMapName,
  onNewMapNameChange,
  onCreate,
  onDelete,
}) {
  const [creating, setCreating] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
  const [validationError, setValidationError] = useState('')
  const activeMap = maps.find((map) => map.id === activeMapId)

  async function handleCreate(event) {
    event.preventDefault()
    const name = newMapName.trim() || `Mapa ${maps.length + 1}`

    setValidationError('')
    setCreating(true)
    try {
      await onCreate(name)
      onNewMapNameChange('')
    } catch (error) {
      setValidationError(error?.message || 'Não foi possível criar o mapa.')
    } finally {
      setCreating(false)
    }
  }

  return (
    <>
      <MapSwitcher as="form" onSubmit={handleCreate}>
        <MapSelect value={activeMapId || ''} onChange={(event) => onSelect(Number(event.target.value))}>
          {maps.map((map) => (
            <option key={map.id} value={map.id}>{map.name}</option>
          ))}
        </MapSelect>
        <MapNameInput
          value={newMapName}
          onChange={(event) => {
            onNewMapNameChange(event.target.value)
            if (validationError) setValidationError('')
          }}
          placeholder="Nome do mapa"
          aria-invalid={Boolean(validationError)}
          title={validationError || 'Nome do mapa'}
        />
        <ToolButton type="submit" $active disabled={creating}>
          {creating ? 'Criando...' : '+ Novo mapa'}
        </ToolButton>
        {maps.length > 1 && (
          <ToolButton type="button" onClick={() => setShowDeleteConfirmation(true)}>Excluir</ToolButton>
        )}
      </MapSwitcher>
      {showDeleteConfirmation && (
        <DeleteBackdrop onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowDeleteConfirmation(false)
        }}>
          <DeleteDialog
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-map-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <DeleteTitle id="delete-map-title">Excluir mapa mental?</DeleteTitle>
            <DeleteText>
              O mapa <strong>{activeMap?.name}</strong> e todas as suas ideias e conexões serão excluídos permanentemente.
            </DeleteText>
            <DeleteActions>
              <CancelButton type="button" onClick={() => setShowDeleteConfirmation(false)}>Cancelar</CancelButton>
              <ConfirmButton
                type="button"
                disabled={deleting}
                onClick={async () => {
                  setDeleting(true)
                  try {
                    await onDelete()
                    setShowDeleteConfirmation(false)
                  } catch (error) {
                    setValidationError(error?.message || 'Não foi possível excluir o mapa.')
                  } finally {
                    setDeleting(false)
                  }
                }}
              >
                {deleting ? 'Excluindo...' : 'Excluir mapa'}
              </ConfirmButton>
            </DeleteActions>
          </DeleteDialog>
        </DeleteBackdrop>
      )}
    </>
  )
}
