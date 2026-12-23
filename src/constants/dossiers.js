// Tipos de cartão: cor e ícone identificam o conteúdo de relance.
export const BLOCK_TYPES = {
  concept: { label: 'Conceito', icon: '◆', color: '#4DA3FF' },
  step: { label: 'Passo', icon: '➜', color: '#2EF2C8' },
  command: { label: 'Comando', icon: '›_', color: '#9B8CFF' },
  alert: { label: 'Atenção', icon: '!', color: '#FF5D73' },
  evidence: { label: 'Evidência', icon: '◉', color: '#FFC857' },
  reference: { label: 'Referência', icon: '↗', color: '#FF7AC6' },
}

export const STATUS = {
  new: { label: 'Novo', color: '#66727F' },
  studying: { label: 'Estudando', color: '#FFC857' },
  done: { label: 'Absorvido', color: '#3DDC97' },
}

const card = (section, type, title, hint) => ({ section, type, title, hint })

export const TEMPLATES = [
  {
    id: 'study',
    name: 'Tema de estudo',
    icon: '◆',
    description: 'Do conceito à prática, para aprender um assunto novo.',
    blocks: [
      card('Fundamentos', 'concept', 'O que é', 'Explique o tema com suas palavras, em poucas linhas.'),
      card('Fundamentos', 'concept', 'Por que importa', 'Onde isso aparece e qual problema causa ou resolve?'),
      card('Funcionamento', 'step', 'Como funciona', 'Descreva o fluxo passo a passo.'),
      card('Prática', 'command', 'Comandos e ferramentas', 'Cole os comandos que você usou ou quer testar.'),
      card('Prática', 'alert', 'Cuidados', 'Erros comuns, riscos e limites do laboratório.'),
      card('Fontes', 'reference', 'Para se aprofundar', 'Links, livros e artigos.'),
    ],
  },
  {
    id: 'vulnerability',
    name: 'Vulnerabilidade',
    icon: '!',
    description: 'Uma falha ou CVE: impacto, exploração e correção.',
    blocks: [
      card('Visão geral', 'concept', 'Resumo da falha', 'CVE, produto, versões afetadas e severidade.'),
      card('Visão geral', 'alert', 'Impacto', 'O que um atacante consegue fazer?'),
      card('Análise', 'step', 'Vetor de ataque', 'Pré-condições e sequência da exploração.'),
      card('Análise', 'command', 'Reprodução em laboratório', 'Comandos usados em ambiente autorizado.'),
      card('Defesa', 'evidence', 'Como detectar', 'Logs, assinaturas e indicadores.'),
      card('Defesa', 'step', 'Correção e mitigação', 'Patch, configuração e medidas temporárias.'),
      card('Fontes', 'reference', 'Referências', 'Aviso do fabricante, NVD e análises.'),
    ],
  },
  {
    id: 'incident',
    name: 'Resposta a incidente',
    icon: '◉',
    description: 'Linha do tempo, evidências e lições aprendidas.',
    blocks: [
      card('Detecção', 'alert', 'O que aconteceu', 'Alerta inicial, data e sistemas envolvidos.'),
      card('Detecção', 'evidence', 'Indicadores (IoCs)', 'IPs, domínios, hashes e contas.'),
      card('Investigação', 'step', 'Linha do tempo', 'Eventos em ordem, com horário.'),
      card('Investigação', 'command', 'Coleta e análise', 'Comandos e consultas executados.'),
      card('Resposta', 'step', 'Contenção e recuperação', 'O que foi isolado, removido e restaurado.'),
      card('Aprendizado', 'concept', 'Lições aprendidas', 'O que mudar para não repetir?'),
    ],
  },
  {
    id: 'phishing',
    name: 'Phishing',
    icon: '↗',
    description: 'Anatomia de uma campanha e como barrá-la.',
    blocks: [
      card('A mensagem', 'evidence', 'Remetente e cabeçalhos', 'Endereço real, SPF, DKIM e DMARC.'),
      card('A mensagem', 'concept', 'Isca usada', 'Qual pretexto e qual senso de urgência?'),
      card('Análise', 'evidence', 'Links e anexos', 'Domínios, redirecionamentos e hashes.'),
      card('Análise', 'alert', 'Sinais de alerta', 'O que deveria levantar suspeita?'),
      card('Defesa', 'step', 'Ações de bloqueio', 'Filtros, bloqueios e aviso aos afetados.'),
    ],
  },
  {
    id: 'blank',
    name: 'Em branco',
    icon: '+',
    description: 'Monte a sua própria trilha.',
    blocks: [],
  },
]

export function createBlocks(template) {
  return template.blocks.map((block) => ({ ...block, id: crypto.randomUUID(), content: '', status: 'new' }))
}

export function progressOf(blocks) {
  const done = blocks.filter((block) => block.status === 'done').length
  return { done, total: blocks.length, percent: blocks.length ? Math.round((done / blocks.length) * 100) : 0 }
}

// Agrupa mantendo a ordem em que cada seção apareceu.
export function groupBySection(blocks) {
  const sections = new Map()
  for (const block of blocks) {
    if (!sections.has(block.section)) sections.set(block.section, [])
    sections.get(block.section).push(block)
  }
  return [...sections].map(([name, items]) => ({ name, items }))
}
