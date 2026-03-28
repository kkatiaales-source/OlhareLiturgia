'use client'

import { useState, useEffect } from 'react'
import { getBuques, addBuque, updateBuque, deleteBuque, type Buque } from '@/lib/store'
import { Plus, Pencil, Trash2, Flower, Save, X, ExternalLink } from 'lucide-react'

const empty = { name: '', descricao: '', fotoUrl: '', valor: 0 }

export default function AdminBuques() {
  const [buques,   setBuques]   = useState<Buque[]>([])
  const [form,     setForm]     = useState(empty)
  const [editId,   setEditId]   = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [loading,  setLoading]  = useState(false)

  function recarregar() { setBuques(getBuques()) }
  useEffect(() => { recarregar() }, [])

  function salvar() {
    if (!form.name.trim()) return alert('Informe o nome do buquê.')
    setLoading(true)
    try {
      const data = {
        name:      form.name.trim(),
        descricao: form.descricao.trim(),
        fotoUrl:   form.fotoUrl.trim(),
        valor:     Number(form.valor) || 0,
      }
      if (editId) updateBuque(editId, data)
      else addBuque(data)
      recarregar()
      cancelar()
    } catch (e) {
      console.error(e)
      alert('Erro ao salvar.')
    }
    setLoading(false)
  }

  function excluir(id: string) {
    if (!confirm('Excluir este buquê?')) return
    deleteBuque(id)
    recarregar()
  }

  function editar(b: Buque) {
    setEditId(b.id)
    setForm({ name: b.name, descricao: b.descricao, fotoUrl: b.fotoUrl, valor: b.valor })
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelar() {
    setEditId(null)
    setForm(empty)
    setShowForm(false)
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-3xl text-roxo-800">Buquês</h2>
          <p className="text-gray-500 font-body text-sm mt-1">{buques.length} buquê(s) cadastrado(s)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)}
            className="btn-roxo flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm">
            <Plus className="w-4 h-4" /> Novo Buquê
          </button>
        )}
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="card-elegante p-6 mb-8 bg-white animate-slide-up">
          <h3 className="font-display text-xl text-roxo-800 mb-4">
            {editId ? 'Editar Buquê' : 'Novo Buquê'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Nome do Buquê *</label>
              <input className="input-elegante" placeholder="Ex: Buquê Romântico com Rosas"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Descrição</label>
              <textarea className="input-elegante resize-none" rows={3}
                placeholder="Descreva o buquê, flores utilizadas, estilo..."
                value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Link da Foto</label>
              <input className="input-elegante" placeholder="https://..."
                value={form.fotoUrl} onChange={e => setForm({ ...form, fotoUrl: e.target.value })} />
              {form.fotoUrl && (
                <img src={form.fotoUrl} alt="preview" className="mt-2 h-32 w-32 object-cover rounded-xl border border-gray-200" />
              )}
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Valor R$ <span className="text-gray-400 text-xs">(referência — pode variar)</span></label>
              <input type="number" className="input-elegante" placeholder="0"
                value={form.valor} onChange={e => setForm({ ...form, valor: Number(e.target.value) })} />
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

      {/* Lista */}
      {buques.length === 0 ? (
        <div className="card-elegante p-12 text-center bg-white">
          <Flower className="w-12 h-12 text-roxo-200 mx-auto mb-4" />
          <p className="font-display text-xl text-gray-400">Nenhum buquê ainda.</p>
          <p className="text-gray-400 font-body text-sm mt-2">Clique em "Novo Buquê" para começar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {buques.map(b => (
            <div key={b.id} className="card-elegante p-5 bg-white flex flex-col gap-3">
              {b.fotoUrl && (
                <img src={b.fotoUrl} alt={b.name}
                  className="w-full h-48 object-cover rounded-xl border border-gray-100" />
              )}
              <div className="flex-1">
                <h3 className="font-display text-lg text-roxo-800 mb-1">{b.name}</h3>
                {b.descricao && <p className="text-gray-500 text-sm font-body line-clamp-2">{b.descricao}</p>}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-sm font-bold text-dourado-700 bg-dourado-50 px-3 py-1 rounded-full border border-dourado-200">
                  R$ {b.valor.toFixed(2).replace('.', ',')}
                  <span className="text-xs text-gray-400 font-normal ml-1">(ref.)</span>
                </span>
                <div className="flex gap-2">
                  {b.fotoUrl && (
                    <a href={b.fotoUrl} target="_blank" rel="noreferrer"
                      className="p-2 rounded-lg text-dourado-600 hover:bg-dourado-50 transition" title="Ver foto">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button onClick={() => editar(b)}
                    className="p-2 rounded-lg text-roxo-500 hover:bg-roxo-50 transition" title="Editar">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => excluir(b.id)}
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
