'use client'

import { useState, useEffect } from 'react'
import { getLeituras, addLeitura, updateLeitura, deleteLeitura, type Leitura } from '@/lib/store'
import { Plus, Pencil, Trash2, BookOpen, Save, X, ExternalLink } from 'lucide-react'

const TIPOS = ['1ª Leitura', 'Salmo Responsorial', '2ª Leitura', 'Evangelho']
const TIPO_CORES: Record<string, string> = {
  '1ª Leitura':        'bg-blue-50 text-blue-700 border-blue-200',
  'Salmo Responsorial': 'bg-green-50 text-green-700 border-green-200',
  '2ª Leitura':        'bg-orange-50 text-orange-700 border-orange-200',
  'Evangelho':          'bg-roxo-50 text-roxo-700 border-roxo-200',
}

const empty = { name: '', type: '1ª Leitura', significado: '', audioUrl: '', videoUrl: '', price: 0 }

export default function AdminLeituras() {
  const [leituras, setLeituras] = useState<Leitura[]>([])
  const [form, setForm]         = useState(empty)
  const [editId, setEditId]     = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [filtro, setFiltro]     = useState('Todos')

  function recarregar() { setLeituras(getLeituras()) }

  useEffect(() => { recarregar() }, [])

  function salvar() {
    if (!form.name.trim()) return alert('Informe o nome da leitura.')
    setLoading(true)
    try {
      const data = {
        name:        form.name.trim(),
        type:        form.type,
        significado: form.significado.trim(),
        audioUrl:    form.audioUrl.trim(),
        videoUrl:    form.videoUrl.trim(),
        price:       Number(form.price) || 0,
      }
      if (editId) {
        updateLeitura(editId, data)
      } else {
        addLeitura(data)
      }
      recarregar()
      cancelar()
    } catch (e) {
      console.error(e)
      alert('Erro ao salvar.')
    }
    setLoading(false)
  }

  function excluir(id: string) {
    if (!confirm('Excluir esta leitura?')) return
    deleteLeitura(id)
    recarregar()
  }

  function editar(l: Leitura) {
    setEditId(l.id)
    setForm({ name: l.name, type: l.type, significado: l.significado, audioUrl: l.audioUrl, videoUrl: l.videoUrl, price: l.price })
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelar() {
    setEditId(null)
    setForm(empty)
    setShowForm(false)
  }

  const filtradas = filtro === 'Todos' ? leituras : leituras.filter(l => l.type === filtro)

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-3xl text-roxo-800">Leituras da Missa</h2>
          <p className="text-gray-500 font-body text-sm mt-1">{leituras.length} leitura(s) cadastrada(s)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)}
            className="btn-roxo flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm">
            <Plus className="w-4 h-4" /> Nova Leitura
          </button>
        )}
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="card-elegante p-6 mb-8 bg-white animate-slide-up">
          <h3 className="font-display text-xl text-roxo-800 mb-4">
            {editId ? 'Editar Leitura' : 'Nova Leitura'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Nome da Leitura *</label>
              <input className="input-elegante" placeholder="Ex: 1 Coríntios 13"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Tipo *</label>
              <select className="input-elegante" value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}>
                {TIPOS.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Valor R$</label>
              <input type="number" className="input-elegante" placeholder="0"
                value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Link do Áudio Narrado</label>
              <input className="input-elegante" placeholder="https://..."
                value={form.audioUrl} onChange={e => setForm({ ...form, audioUrl: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Link do Vídeo (opcional)</label>
              <input className="input-elegante" placeholder="https://youtube.com/..."
                value={form.videoUrl} onChange={e => setForm({ ...form, videoUrl: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-body text-gray-600 mb-1">Significado / Explicação para a Noiva</label>
              <textarea
                className="input-elegante resize-none"
                rows={5}
                placeholder="Explique o contexto e o porquê desta leitura ser especial para um casamento..."
                value={form.significado}
                onChange={e => setForm({ ...form, significado: e.target.value })}
              />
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
        {['Todos', ...TIPOS].map(t => (
          <button key={t} onClick={() => setFiltro(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-body border transition ${
              filtro === t
                ? 'bg-roxo-700 text-white border-roxo-700'
                : 'bg-white text-gray-600 border-gray-200 hover:border-roxo-300'
            }`}>
            {t}
          </button>
        ))}
      </div>

      {/* Lista */}
      {filtradas.length === 0 ? (
        <div className="card-elegante p-12 text-center bg-white">
          <BookOpen className="w-12 h-12 text-roxo-200 mx-auto mb-4" />
          <p className="font-display text-xl text-gray-400">Nenhuma leitura aqui.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtradas.map(l => (
            <div key={l.id} className="card-elegante p-5 bg-white">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-xs font-body font-bold px-2.5 py-0.5 rounded-full border ${TIPO_CORES[l.type] || ''}`}>
                      {l.type}
                    </span>
                    <h3 className="font-display text-lg text-roxo-800">{l.name}</h3>
                  </div>
                  {l.significado && (
                    <p className="text-gray-500 text-sm font-body line-clamp-2 mb-2">{l.significado}</p>
                  )}
                  <div className="flex gap-3 text-xs font-body">
                    {l.audioUrl && (
                      <a href={l.audioUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-roxo-500 hover:underline">
                        <ExternalLink className="w-3 h-3" /> Áudio
                      </a>
                    )}
                    {l.videoUrl && (
                      <a href={l.videoUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-dourado-600 hover:underline">
                        <ExternalLink className="w-3 h-3" /> Vídeo
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-body text-sm font-bold text-dourado-700 bg-dourado-50 px-3 py-1 rounded-full border border-dourado-200">
                    R$ {l.price.toFixed(2)}
                  </span>
                  <div className="flex gap-2">
                    <button onClick={() => editar(l)}
                      className="p-2 rounded-lg text-roxo-500 hover:bg-roxo-50 transition"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => excluir(l.id)}
                      className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
