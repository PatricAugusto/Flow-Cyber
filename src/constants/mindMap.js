// Área útil do mapa. A origem (0,0) é o canto do Canvas original (1920x2400);
// limites negativos ampliam o espaço para todos os lados sem mover cards já salvos.
export const MAP_BOUNDS = { minX: -3840, maxX: 5760, minY: -4800, maxY: 7200 }

export const CHILD_GAP_X = 320
export const CHILD_GAP_Y = 120

export const LEVEL_NAMES = ['Pais', 'Filhos', 'Netos', 'Bisnetos']

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}
