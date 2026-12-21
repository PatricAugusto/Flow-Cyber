// Nível de cada card na hierarquia: 0 = sem pai, 1 = filho, 2 = neto...
// Com vários pais vale o caminho mais longo, para o filho nunca repetir o nível de um pai.
export function getNodeLevels(nodes, edges) {
  const parents = new Map(nodes.map((node) => [node.id, []]))
  edges.forEach((edge) => {
    if (parents.has(edge.source) && parents.has(edge.target)) {
      parents.get(edge.target).push(edge.source)
    }
  })

  const levels = {}
  const visiting = new Set()

  function resolve(id) {
    if (levels[id] !== undefined) return levels[id]
    visiting.add(id)
    let level = 0
    parents.get(id).forEach((parentId) => {
      // Ignora a conexão que fecharia um ciclo.
      if (!visiting.has(parentId)) level = Math.max(level, resolve(parentId) + 1)
    })
    visiting.delete(id)
    levels[id] = level
    return level
  }

  nodes.forEach((node) => resolve(node.id))
  return levels
}

export function getLevelColor(theme, level = 0) {
  const palette = theme.colors.mindMapLevels
  return palette[level % palette.length]
}
