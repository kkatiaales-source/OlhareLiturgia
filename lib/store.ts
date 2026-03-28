// Armazenamento local (localStorage) — substitui o Firebase.
// Para conectar outro banco no futuro, basta reimplementar estas funções.

export interface Cantico {
  id: string
  name: string
  type?: string
  letra?: string
  audioUrl: string
  videoUrl: string
  price: number
}

export interface Leitura {
  id: string
  name: string
  type: string
  significado: string
  audioUrl: string
  videoUrl: string
  price: number
}

export interface Buque {
  id: string
  name: string
  descricao: string
  fotoUrl: string
  valor: number
}

export interface ItemDecoracao {
  id: string
  name: string
  descricao: string
  fotoUrl: string
  valor: number
  categoria: 'tapete' | 'coluna' | 'cachepô' | 'outro'
}

export interface PacoteConfig {
  basico: number
  elaborado: number
}

function gerarId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

// ─── Cânticos ────────────────────────────────────────────────────────────────

export function getCanticos(): Cantico[] {
  if (typeof window === 'undefined') return []
  return JSON.parse(localStorage.getItem('canticos') || '[]')
}

function salvarCanticos(items: Cantico[]) {
  items.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
  localStorage.setItem('canticos', JSON.stringify(items))
}

export function addCantico(data: Omit<Cantico, 'id'>): Cantico {
  const items = getCanticos()
  const item: Cantico = { ...data, id: gerarId() }
  items.push(item)
  salvarCanticos(items)
  return item
}

export function updateCantico(id: string, data: Omit<Cantico, 'id'>) {
  salvarCanticos(getCanticos().map(c => (c.id === id ? { ...data, id } : c)))
}

export function deleteCantico(id: string) {
  localStorage.setItem('canticos', JSON.stringify(getCanticos().filter(c => c.id !== id)))
}

// ─── Leituras ─────────────────────────────────────────────────────────────────

export function getLeituras(): Leitura[] {
  if (typeof window === 'undefined') return []
  return JSON.parse(localStorage.getItem('leituras') || '[]')
}

function salvarLeituras(items: Leitura[]) {
  items.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
  localStorage.setItem('leituras', JSON.stringify(items))
}

export function addLeitura(data: Omit<Leitura, 'id'>): Leitura {
  const items = getLeituras()
  const item: Leitura = { ...data, id: gerarId() }
  items.push(item)
  salvarLeituras(items)
  return item
}

export function updateLeitura(id: string, data: Omit<Leitura, 'id'>) {
  salvarLeituras(getLeituras().map(l => (l.id === id ? { ...data, id } : l)))
}

export function deleteLeitura(id: string) {
  localStorage.setItem('leituras', JSON.stringify(getLeituras().filter(l => l.id !== id)))
}

// ─── Buquês ───────────────────────────────────────────────────────────────────

export function getBuques(): Buque[] {
  if (typeof window === 'undefined') return []
  return JSON.parse(localStorage.getItem('buques') || '[]')
}

function salvarBuques(items: Buque[]) {
  localStorage.setItem('buques', JSON.stringify(items))
}

export function addBuque(data: Omit<Buque, 'id'>): Buque {
  const items = getBuques()
  const item: Buque = { ...data, id: gerarId() }
  items.push(item)
  salvarBuques(items)
  return item
}

export function updateBuque(id: string, data: Omit<Buque, 'id'>) {
  salvarBuques(getBuques().map(b => (b.id === id ? { ...data, id } : b)))
}

export function deleteBuque(id: string) {
  localStorage.setItem('buques', JSON.stringify(getBuques().filter(b => b.id !== id)))
}

// ─── Itens de Decoração ───────────────────────────────────────────────────────

export function getItensDecoracao(): ItemDecoracao[] {
  if (typeof window === 'undefined') return []
  return JSON.parse(localStorage.getItem('itensDecoracao') || '[]')
}

function salvarItensDecoracao(items: ItemDecoracao[]) {
  localStorage.setItem('itensDecoracao', JSON.stringify(items))
}

export function addItemDecoracao(data: Omit<ItemDecoracao, 'id'>): ItemDecoracao {
  const items = getItensDecoracao()
  const item: ItemDecoracao = { ...data, id: gerarId() }
  items.push(item)
  salvarItensDecoracao(items)
  return item
}

export function updateItemDecoracao(id: string, data: Omit<ItemDecoracao, 'id'>) {
  salvarItensDecoracao(getItensDecoracao().map(i => (i.id === id ? { ...data, id } : i)))
}

export function deleteItemDecoracao(id: string) {
  localStorage.setItem('itensDecoracao', JSON.stringify(getItensDecoracao().filter(i => i.id !== id)))
}

// ─── Pacotes ──────────────────────────────────────────────────────────────────

export function getPacoteConfig(): PacoteConfig {
  if (typeof window === 'undefined') return { basico: 850, elaborado: 1350 }
  return JSON.parse(localStorage.getItem('pacotes') || '{"basico":850,"elaborado":1350}')
}

export function savePacoteConfig(config: PacoteConfig) {
  localStorage.setItem('pacotes', JSON.stringify(config))
}
