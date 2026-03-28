'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Heart } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [showAdminModal, setShowAdminModal] = useState(false)
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [shake, setShake] = useState(false)

  const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123'

  function entrarAdmin() {
    if (senha === ADMIN_PASSWORD) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('cerimonia_admin', 'true')
      }
      router.push('/admin')
    } else {
      setErro('Senha incorreta. Tente novamente.')
      setShake(true)
      setTimeout(() => setShake(false), 600)
      setSenha('')
    }
  }

  return (
    <main className="min-h-screen bg-ornamental flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">

      {/* Ornamentos de fundo */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-8 left-8 text-dourado-300 opacity-20 text-7xl font-display italic">✦</div>
        <div className="absolute top-20 right-12 text-dourado-300 opacity-15 text-5xl font-display">✦</div>
        <div className="absolute bottom-16 left-16 text-dourado-300 opacity-15 text-6xl font-display">✦</div>
        <div className="absolute bottom-8 right-8 text-dourado-300 opacity-20 text-8xl font-display italic">✦</div>
        {/* Linhas decorativas */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-dourado-500 opacity-40" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-t from-transparent to-dourado-500 opacity-40" />
      </div>

      {/* Logo / Cabeçalho */}
      <div className="text-center mb-12 animate-fade-in z-10">
        <p className="text-dourado-300 text-sm uppercase tracking-[0.35em] font-body mb-3 opacity-80">
          Música Sacra para Casamentos
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-white leading-tight mb-2">
          Cerimônia
        </h1>
        <h1 className="font-display text-5xl md:text-6xl text-shimmer leading-tight mb-4">
          Paraná
        </h1>
        <hr className="gold-divider w-48 mx-auto" />
        <p className="text-white/60 font-body text-base mt-4 max-w-sm mx-auto leading-relaxed">
          Monte sua cerimônia de casamento com cânticos e leituras personalizadas, com o carinho que esse momento merece.
        </p>
      </div>

      {/* Ícone de coração animado */}
      <div className="mb-10 z-10 animate-fade-in">
        <div className="w-16 h-16 rounded-full border-2 border-dourado-400 flex items-center justify-center shadow-lg shadow-dourado-900/30">
          <Heart className="w-8 h-8 fill-dourado-400 text-dourado-400" />
        </div>
      </div>

      {/* Botões principais */}
      <div className="flex flex-col gap-5 w-full max-w-sm z-10 animate-slide-up">

        {/* Modo Noiva */}
        <button
          onClick={() => router.push('/noiva')}
          className="btn-dourado rounded-2xl px-8 py-5 text-lg font-display flex items-center justify-center gap-3 shadow-xl"
        >
          <Heart className="w-6 h-6 fill-roxo-800 text-roxo-800" />
          <span>Modo Noiva</span>
          <span className="text-roxo-700 text-sm font-body font-normal">— monte seu orçamento</span>
        </button>

        {/* Modo Administrador */}
        <button
          onClick={() => setShowAdminModal(true)}
          className="btn-roxo rounded-2xl px-8 py-5 text-lg font-display flex items-center justify-center gap-3 shadow-xl border border-roxo-400/30"
        >
          <Lock className="w-5 h-5" />
          <span>Modo Administrador</span>
        </button>
      </div>

      {/* Rodapé */}
      <p className="mt-16 text-white/30 text-xs font-body z-10 text-center">
        © Cerimônia Paraná — Todos os direitos reservados
      </p>

      {/* Modal de senha */}
      {showAdminModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div
            className={`card-elegante w-full max-w-sm p-8 bg-white animate-slide-up ${shake ? 'animate-bounce' : ''}`}
            style={shake ? { animation: 'shake 0.4s ease' } : {}}
          >
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-roxo-100 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-7 h-7 text-roxo-600" />
              </div>
              <h2 className="font-display text-2xl text-roxo-800">Área do Músico</h2>
              <p className="text-gray-500 text-sm mt-1 font-body">Digite a senha para continuar</p>
            </div>

            <input
              type="password"
              placeholder="Senha..."
              value={senha}
              onChange={e => { setSenha(e.target.value); setErro('') }}
              onKeyDown={e => e.key === 'Enter' && entrarAdmin()}
              className="input-elegante mb-3"
              autoFocus
            />

            {erro && (
              <p className="text-red-500 text-sm text-center mb-3 font-body">{erro}</p>
            )}

            <div className="flex gap-3 mt-2">
              <button
                onClick={() => { setShowAdminModal(false); setSenha(''); setErro('') }}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-body hover:bg-gray-50 transition"
              >
                Cancelar
              </button>
              <button
                onClick={entrarAdmin}
                className="flex-1 btn-roxo py-3 rounded-xl font-body"
              >
                Entrar
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-8px); }
          40%       { transform: translateX(8px); }
          60%       { transform: translateX(-6px); }
          80%       { transform: translateX(6px); }
        }
      `}</style>
    </main>
  )
}
