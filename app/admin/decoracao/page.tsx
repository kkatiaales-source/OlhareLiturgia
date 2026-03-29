'use client'

import { useState, useEffect } from 'react'
import { getItensDecoracao, addItemDecoracao, updateItemDecoracao, deleteItemDecoracao, type ItemDecoracao } from '@/lib/store'
import { Plus, Pencil, Trash2, Sparkles, Save, X, ExternalLink } from 'lucide-react'

const CATEGORIAS: { id: ItemDecoracao['categoria']; label: string }[] = [
  { id: 'tapete',  label: 'Tapete'  },
  { id: 'coluna',  label: 'Coluna'  },
  { id: 'cachepô', label: 'Cachepô' },
  { id: 'outro',   label: 'Outro'   },
]

const CAT_CORES: Record<string, string> = {
  tapete:  'bg-pink-50 text-pink-700 border-pink-200',
  coluna:  'bg-amber-50 text-amber-700 border-amber-200',
  cachepô: 'bg-green-50 text-green-700 border-green-200',
  outro:   'bg-gray-50 text-gray-600 border-gray-200',
}

const empty = { name: '', descricao: '', fotoUrl: '', valor: 0, categoria: 'tapete' as ItemDecoracao['categoria'] }

export default function AdminDecoracao() {
  const [itens,    setItens]    = useState<ItemDecoracao[]>([])
  const [form,     setForm]     = useState(empty)
  const [editId,   setEditId]   = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [filtro,   setFiltro]   = useState<string>('Todos')

  async function recarregar() {
    const lista = await getItensDecoracao()
    setItens(lista)
  }

  useEffect(() => { recarregar() }, [])

  async function salvar() {
    if (!form.name.trim()) return alert('Informe o nome do item.')
    setLoading(true)
    try {
      const data = {
        name:      form.name.trim(),
        descricao: form.descricao.trim(),
        fotoUrl:   form.fotoUrl.trim(),
        valor:     Number(form.valor) || 0,
        categoria: form.categoria,
      }
      if (editId) await updateItemDecoracao(editId, data)
      else await addItemDecoracao(data)
      await recarregar()
      cancelar()
    } catch (e) {
      console.error(e)
      alert('Erro ao salvar.')
    }
    setLoading(false)
  }

  async function excluir(id: string) {
    if (!confirm('Excluir este item?')) return
    await deleteItemDecoracao(id)
    await recarregar()
  }

  function editar(i: ItemDecoracao) {
    setEditId(i.id)
    setForm({ name: i.name, descricao: i.descricao, fotoUrl: i.fotoUrl, valor: i.valor, categoria: i.categoria })
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelar() {
    setEditId(null)
    setForm(empty)
    setShowForm(false)
  }

  const filtrados = filtro === 'Todos' ? itens : itens.filter(i => i.categoria === filtro)

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-3xl text-roxo-800">Decoração</h2>
          <p className="text-gray-500 font-body text-sm mt-1">{itens.length} item(ns) cadastrado(s)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)}
            className="btn-roxo flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm">
            <Plus className="w-4 h-4" /> Novo Item
          </button>
        )}
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="card-elegante p-6 mb-8 bg-white animate-slide-up">
          <h3 className="font-display text-xl text-roxo-800 mb-4">
            {editId ? 'Editar Item' : 'Novo Item de Decoração'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Nome do Item *</label>
              <input className="input-elegante" placeholder="Ex: Tapete Branco Rendado"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Categoria *</label>
              <select className="input-elegante" value={form.categoria}
                onChange={e => setForm({ ...form, categoria: e.target.value as ItemDecoracao['categoria'] })}>
                {CATEGORIAS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Valor R$ (aluguel)</label>
              <input type="number" className="input-elegante" placeholder="0"
                value={form.valor} onChange={e => setForm({ ...form, valor: Number(e.target.value) })} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Descrição</label>
              <textarea className="input-elegante resize-none" rows={3}
                placeholder="Descreva o item, tamanho, material, observações..."
                value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Link da Foto</label>
              <input className="input-elegante" placeholder="https://..."
                value={form.fotoUrl} onChange={e => setForm({ ...form, fotoUrl: e.target.value })} />
              {form.fotoUrl && (
                <img src={form.fotoUrl} alt="preview"
                  className="mt-2 h-32 w-32 object-cover rounded-xl border border-gray-200" />
              )}
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={cancelar}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-body hover:bg-gray-50 transition">
              <X className="w-4 h-4" /> Cancelar
            </button>
            <button onClick={salvar} disabled={loading}
              className="btn-dourado flex items-center gap-2 px-6 py-2.5 rounded-xl font-body">
              <Save className="w-4 h-4" /> {loading ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Todos', ...CATEGORIAS.map(c => c.id)].map(f => (
          <button key={f} onClick={() => setFiltro(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-body border transition capitalize ${
              filtro === f ? 'bg-roxo-700 text-white border-roxo-700' : 'bg-white text-gray-600 border-gray-200 hover:border-roxo-300'
            }`}>
            {f === 'Todos' ? 'Todos' : CATEGORIAS.find(c => c.id === f)?.label}
          </button>
        ))}
      </div>

      {/* Lista */}
      {filtrados.length === 0 ? (
        <div className="card-elegante p-12 text-center bg-white">
          <Sparkles className="w-12 h-12 text-roxo-200 mx-auto mb-4" />
          <p className="font-display text-xl text-gray-400">Nenhum item aqui.</p>
          <p className="text-gray-400 font-body text-sm mt-2">Clique em "Novo Item" para começar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtrados.map(i => (
            <div key={i.id} className="card-elegante p-5 bg-white flex flex-col gap-3">
              {i.fotoUrl && (
                <img src={i.fotoUrl} alt={i.name}
                  className="w-full h-48 object-cover rounded-xl border border-gray-100" />
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-body font-bold px-2.5 py-0.5 rounded-full border capitalize ${CAT_CORES[i.categoria]}`}>
                    {CATEGORIAS.find(c => c.id === i.categoria)?.label}
                  </span>
                  <h3 className="font-display text-lg text-roxo-800">{i.name}</h3>
                </div>
                {i.descricao && <p className="text-gray-500 text-sm font-body line-clamp-2">{i.descricao}</p>}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-sm font-bold text-dourado-700 bg-dourado-50 px-3 py-1 rounded-full border border-dourado-200">
                  R$ {i.valor.toFixed(2).replace('.', ',')}
                </span>
                <div className="flex gap-2">
                  {i.fotoUrl && (
                    <a href={i.fotoUrl} target="_blank" rel="noreferrer"
                      className="p-2 rounded-lg text-dourado-600 hover:bg-dourado-50 transition" title="Ver foto">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button onClick={() => editar(i)}
                    className="p-2 rounded-lg text-roxo-500 hover:bg-roxo-50 transition" title="Editar">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => excluir(i.id)}
                    className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition" title="Excluir">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
