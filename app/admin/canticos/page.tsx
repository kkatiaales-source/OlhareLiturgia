'use client'

import { useState, useEffect } from 'react'
import { getCanticos, addCantico, updateCantico, deleteCantico, type Cantico } from '@/lib/store'
import { Plus, Pencil, Trash2, Music, Save, X, ExternalLink } from 'lucide-react'

const empty = { name: '', audioUrl: '', videoUrl: '', price: 0 }

export default function AdminCanticos() {
  const [canticos, setCanticos] = useState<Cantico[]>([])
  const [form,     setForm]     = useState(empty)
  const [editId,   setEditId]   = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [loading,  setLoading]  = useState(false)

  async function recarregar() {
    const lista = await getCanticos()
    setCanticos(lista)
  }

  useEffect(() => { recarregar() }, [])

  async function salvar() {
    if (!form.name.trim()) return alert('Informe o nome do cântico.')
    setLoading(true)
    try {
      const data = {
        name:     form.name.trim(),
        audioUrl: form.audioUrl.trim(),
        videoUrl: form.videoUrl.trim(),
        price:    Number(form.price) || 0,
      }
      if (editId) await updateCantico(editId, data)
      else await addCantico(data)
      await recarregar()
      cancelar()
    } catch (e) {
      console.error(e)
      alert('Erro ao salvar.')
    }
    setLoading(false)
  }

  async function excluir(id: string) {
    if (!confirm('Excluir este cântico?')) return
    await deleteCantico(id)
    await recarregar()
  }

  function editar(c: Cantico) {
    setEditId(c.id)
    setForm({ name: c.name, audioUrl: c.audioUrl, videoUrl: c.videoUrl, price: c.price })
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
          <h2 className="font-display text-3xl text-roxo-800">Cânticos</h2>
          <p className="text-gray-500 font-body text-sm mt-1">{canticos.length} cântico(s) cadastrado(s)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)}
            className="btn-roxo flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm">
            <Plus className="w-4 h-4" /> Novo Cântico
          </button>
        )}
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="card-elegante p-6 mb-8 bg-white animate-slide-up">
          <h3 className="font-display text-xl text-roxo-800 mb-4">
            {editId ? 'Editar Cântico' : 'Novo Cântico'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Nome do Cântico *</label>
              <input className="input-elegante" placeholder="Ex: Eternos Amigos" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Link do Áudio (MP3 ou YouTube)</label>
              <input className="input-elegante" placeholder="https://..." value={form.audioUrl}
                onChange={e => setForm({ ...form, audioUrl: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Link do Vídeo (opcional)</label>
              <input className="input-elegante" placeholder="https://youtube.com/..." value={form.videoUrl}
                onChange={e => setForm({ ...form, videoUrl: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Valor R$</label>
              <input type="number" className="input-elegante" placeholder="0" value={form.price}
                onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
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
      {canticos.length === 0 ? (
        <div className="card-elegante p-12 text-center bg-white">
          <Music className="w-12 h-12 text-roxo-200 mx-auto mb-4" />
          <p className="font-display text-xl text-gray-400">Nenhum cântico ainda.</p>
          <p className="text-gray-400 font-body text-sm mt-2">Clique em "Novo Cântico" para começar.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {canticos.map(c => (
            <div key={c.id} className="card-elegante p-5 bg-white flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Music className="w-4 h-4 text-roxo-500" />
                  <h3 className="font-display text-lg text-roxo-800">{c.name}</h3>
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-body text-gray-500">
                  {c.audioUrl && (
                    <a href={c.audioUrl} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1 text-roxo-500 hover:underline">
                      <ExternalLink className="w-3 h-3" /> Áudio
                    </a>
                  )}
                  {c.videoUrl && (
                    <a href={c.videoUrl} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1 text-dourado-600 hover:underline">
                      <ExternalLink className="w-3 h-3" /> Vídeo
                    </a>
                  )}
                  {!c.audioUrl && !c.videoUrl && <span className="text-gray-400 italic">Sem links</span>}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-body text-sm font-bold text-dourado-700 bg-dourado-50 px-3 py-1 rounded-full border border-dourado-200">
                  R$ {c.price.toFixed(2)}
                </span>
                <div className="flex gap-2">
                  <button onClick={() => editar(c)}
                    className="p-2 rounded-lg text-roxo-500 hover:bg-roxo-50 transition" title="Editar">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => excluir(c.id)}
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
