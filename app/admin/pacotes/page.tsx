'use client'

import { useState, useEffect } from 'react'
import { getPacoteConfig, savePacoteConfig } from '@/lib/store'
import { Package, Save, Info } from 'lucide-react'

export default function AdminPacotes() {
  const [basico,    setBasico]    = useState(850)
  const [elaborado, setElaborado] = useState(1350)
  const [loading,   setLoading]   = useState(false)
  const [saved,     setSaved]     = useState(false)

  useEffect(() => {
    async function carregar() {
      const config = await getPacoteConfig()
      setBasico(config.basico)
      setElaborado(config.elaborado)
    }
    carregar()
  }, [])

  async function salvar() {
    setLoading(true)
    try {
      await savePacoteConfig({ basico, elaborado })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (e) {
      console.error(e)
      alert('Erro ao salvar.')
    }
    setLoading(false)
  }

  return (
    <div className="animate-fade-in max-w-2xl">
      <div className="mb-8">
        <h2 className="font-display text-3xl text-roxo-800">Pacotes</h2>
        <p className="text-gray-500 font-body text-sm mt-1">Configure os valores de referência exibidos para a noiva.</p>
      </div>

      <div className="card-elegante p-6 bg-white mb-6">
        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl mb-6 border border-blue-100">
          <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-body text-blue-700 leading-relaxed">
            <strong>Como funciona:</strong> Os valores dos pacotes aparecem nos botões de escolha da noiva. O total é calculado automaticamente com base no pacote escolhido e nas entradas especiais selecionadas.
          </p>
        </div>

        <div className="grid gap-6">
          <div className="border border-gray-200 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-roxo-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-roxo-600" />
              </div>
              <div>
                <h3 className="font-display text-lg text-roxo-800">Pacote Básico</h3>
                <p className="text-gray-400 text-xs font-body">Valor de referência</p>
              </div>
            </div>
            <label className="block text-sm font-body text-gray-600 mb-1">Valor R$</label>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 font-body">R$</span>
              <input type="number" className="input-elegante max-w-[160px]"
                value={basico} onChange={e => setBasico(Number(e.target.value))} />
            </div>
          </div>

          <div className="border border-dourado-200 rounded-xl p-5 bg-dourado-50/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-dourado-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-dourado-700" />
              </div>
              <div>
                <h3 className="font-display text-lg text-dourado-800">Pacote Elaborado</h3>
                <p className="text-gray-400 text-xs font-body">Valor de referência</p>
              </div>
            </div>
            <label className="block text-sm font-body text-gray-600 mb-1">Valor R$</label>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 font-body">R$</span>
              <input type="number" className="input-elegante max-w-[160px]"
                value={elaborado} onChange={e => setElaborado(Number(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <button onClick={salvar} disabled={loading}
            className="btn-dourado flex items-center gap-2 px-6 py-3 rounded-xl font-body">
            <Save className="w-4 h-4" />
            {loading ? 'Salvando...' : 'Salvar Pacotes'}
          </button>
          {saved && <span className="text-green-600 font-body text-sm animate-fade-in">✓ Salvo com sucesso!</span>}
        </div>
      </div>
    </div>
  )
}
