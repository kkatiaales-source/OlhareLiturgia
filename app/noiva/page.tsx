'use client'

import { useState, useEffect, useCallback } from 'react'
import { getCanticos, getLeituras, getBuques, getDecoracaoFotos, type Cantico, type Leitura } from '@/lib/store'
import {
  Heart, Music, BookOpen, Play, Video, Send,
  ChevronDown, ChevronUp, Sparkles, ArrowLeft, FileText, Flower, Camera
} from 'lucide-react'
import Link from 'next/link'

// ─── Constantes ────────────────────────────────────────────────────────────────

const WHATSAPP = '5544984292732'

const TIPOS_LEITURA = ['1ª Leitura', 'Salmo Responsorial', 'Evangelho']
const TIPO_EMOJI: Record<string, string> = {
  '1ª Leitura': '📖', 'Salmo Responsorial': '🎶', 'Evangelho': '✝️'
}
const TIPO_COR: Record<string, string> = {
  '1ª Leitura':         'border-blue-200 bg-blue-50',
  'Salmo Responsorial': 'border-green-200 bg-green-50',
  'Evangelho':          'border-purple-200 bg-purple-50',
}

const PACOTES_MUSICA = [
  { id: 'voz-violao',          label: 'Voz + Violão',            valor: 700  },
  { id: 'voz-violao-violino',  label: 'Voz + Violão + Violino',  valor: 1000 },
  { id: 'voz-teclado-violao',  label: 'Voz + Teclado + Violão',  valor: 900  },
  { id: 'voz-teclado-violino', label: 'Voz + Teclado + Violino', valor: 1200 },
]

const ENTRADAS_ESPECIAIS = [
  { id: 'florista',     label: 'Florista'        },
  { id: 'nossaSenhora', label: 'Nossa Senhora'   },
  { id: 'plaquinhas',   label: 'Plaquinhas'      },
  { id: 'biblia',       label: 'Bíblia'          },
  { id: 'pajem',        label: 'Daminha / Pajem' },
]
const VALOR_ESPECIAL = 150

const MOMENTOS_TRADICIONAL = [
  'Noivo', 'Pais', 'Padrinhos', 'Noiva', 'Aliança', 'Canto da Ata', 'Final'
]

const COMBINACOES = [
  {
    id: 'c1', titulo: '💛 O Amor que vem de Deus',
    leitura: 'Cântico dos Cânticos 2,8-10.14.16a; 8,6-7', leituraDesc: '"O amor é forte como a morte"',
    evangelho: 'João 15,9-12', evangelhoDesc: '"Amai-vos uns aos outros como eu vos amei"',
  },
  {
    id: 'c2', titulo: '🤍 A Aliança e a Fidelidade',
    leitura: 'Gênesis 1,26-28.31a', leituraDesc: '"Criou o homem e a mulher à sua imagem"',
    evangelho: 'Mateus 19,3-6', evangelhoDesc: '"O que Deus uniu, o homem não separe"',
  },
  {
    id: 'c3', titulo: '🕊️ O Amor que Serve e Persevera',
    leitura: '1 Coríntios 12,31—13,8a', leituraDesc: '"O amor é paciente, o amor é bondoso"',
    evangelho: 'João 2,1-11', evangelhoDesc: '"As bodas de Caná — o primeiro milagre de Jesus"',
  },
]

// Decoração — bancos
const IGREJAS = [
  { id: 'catedral',    label: 'Catedral',           bancos: 34 },
  { id: 'palotti',     label: 'Palotti',             bancos: 38 },
  { id: 'cripta',      label: 'Cripta Catedral',     bancos: 10 },
  { id: 'capela',      label: 'Capela 1º de Maio',   bancos: 22 },
]

const ESTILOS_BANCO = [
  { id: 'voal',      label: 'Voal no banco',                desc: 'Elegante e delicado'              },
  { id: 'cetim',     label: 'Laços de cetim + acessórios',  desc: 'Clássico e sofisticado'           },
]

const OPCOES_MOSQUITINHO = [
  { id: 'delicado',   label: 'Delicado',   desc: 'Toque sutil de mosquitinho',       valorPorBanco: 40.83 },
  { id: 'harmonioso', label: 'Harmonioso', desc: 'Equilíbrio perfeito de flores',    valorPorBanco: 59.58 },
  { id: 'elegante',   label: 'Elegante',   desc: 'Cheio e exuberante',               valorPorBanco: 77.91 },
]

const ESPACAMENTO_BANCOS = [
  { id: 'cada1', label: 'A cada 1 banco',  multiplicador: 1.0 },
  { id: 'cada2', label: 'A cada 2 bancos', multiplicador: 0.5 },
]

const ADICIONAIS_DECORACAO = [
  { id: 'tapete',           label: 'Tapete',                    valor: 60   },
  { id: 'coluna1',          label: '1 Coluna de ferro',         valor: 35   },
  { id: 'coluna2',          label: '2 Colunas de ferro',        valor: 70   },
  { id: 'cachepoBotanico',  label: 'Cachepô de vidro (aluguel)',valor: 35   },
  { id: 'arranjoAsterGrande', label: 'Arranjo grande de Aster', valor: 102  },
  { id: 'arranjoAsterPequeno','label': 'Arranjo pequeno de Aster', valor: 80 },
  { id: 'arranjoMosquitinho', label: 'Arranjo cheio de Mosquitinho', valor: 140 },
]

// ─── Componente ────────────────────────────────────────────────────────────────

export default function NoivaPage() {
  // dados
  const [canticos,   setCanticos]  = useState<Cantico[]>([])
  const [leituras,   setLeituras]  = useState<Leitura[]>([])

  // formulário dados noiva
  const [nomeNoiva,      setNomeNoiva]      = useState('')
  const [nomeNoivo,      setNomeNoivo]      = useState('')
  const [telefone,       setTelefone]       = useState('')
  const [dataCasamento,  setDataCasamento]  = useState('')
  const [igreja,         setIgreja]         = useState('')

  // música
  const [pacoteSelecionado,   setPacoteSelecionado]   = useState<string | null>(null)
  const [tradicional,          setTradicional]          = useState(false)
  const [entradasEspeciais,    setEntradasEspeciais]    = useState<Set<string>>(new Set())
  const [selectedCanticos,     setSelectedCanticos]     = useState<Set<string>>(new Set())
  const [selectedLeituras,     setSelectedLeituras]     = useState<Record<string, string>>({})
  const [combinacaoEscolhida,  setCombinacaoEscolhida]  = useState<string | null>(null)
  const [salmoLetraAberto,     setSalmoLetraAberto]     = useState<string | null>(null)

  // buquê
  const [buqueSelecionado,     setBuqueSelecionado]     = useState<string | null>(null)

  // decoração
  const [igrejaDec,       setIgrejaDec]       = useState<string | null>(null)
  const [estiloBanco,     setEstiloBanco]     = useState<string | null>(null)
  const [mosquitinho,     setMosquitinho]     = useState<string | null>(null)
  const [espacamento,     setEspacamento]     = useState<string | null>(null)
  const [adicionais,      setAdicionais]      = useState<Set<string>>(new Set())

  // UI
  const [secaoAberta, setSecaoAberta] = useState<'canticos' | 'leituras' | null>(null)
  const [enviando,    setEnviando]    = useState(false)

  useEffect(() => {
    setCanticos(getCanticos())
    setLeituras(getLeituras())
  }, [])

  // ── Cálculos ──
  const temEspecial   = entradasEspeciais.size > 0
  const valorPacote   = PACOTES_MUSICA.find(p => p.id === pacoteSelecionado)?.valor ?? 0
  const valorEspecial = temEspecial ? VALOR_ESPECIAL : 0
  const subtotalMusica = valorPacote + valorEspecial

  // decoração bancos
  const igrejaDados    = IGREJAS.find(i => i.id === igrejaDec)
  const mosquitinhoDados = OPCOES_MOSQUITINHO.find(m => m.id === mosquitinho)
  const espacamentoDados = ESPACAMENTO_BANCOS.find(e => e.id === espacamento)
  const qtdBancosDecorados = igrejaDados && espacamentoDados
    ? Math.ceil(igrejaDados.bancos * espacamentoDados.multiplicador)
    : 0
  const valorBancos = mosquitinhoDados ? qtdBancosDecorados * mosquitinhoDados.valorPorBanco : 0
  const valorAdicionais = Array.from(adicionais)
    .reduce((sum, id) => sum + (ADICIONAIS_DECORACAO.find(a => a.id === id)?.valor ?? 0), 0)
  const subtotalDecoracao = valorBancos + valorAdicionais

  // desconto buquê
  const fechouMusica     = !!pacoteSelecionado
  const fechouDecoracao  = !!igrejaDec && !!mosquitinho
  const temDesconto      = fechouMusica || fechouDecoracao
  const fechouMusicaEBuque = fechouMusica && !!buqueSelecionado
  const ganhaRoteiro     = fechouMusicaEBuque

  // ── Handlers ──
  function toggleEntrada(id: string) {
    setEntradasEspeciais(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  function toggleCantico(id: string) {
    setSelectedCanticos(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  function toggleAdicional(id: string) {
    setAdicionais(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  function selecionarLeitura(tipo: string, id: string) {
    setSelectedLeituras(prev => ({ ...prev, [tipo]: id }))
  }
  const leiturasPorTipo = useCallback((tipo: string) => leituras.filter(l => l.type === tipo), [leituras])

  // ── Envio ──
  function enviar(tipo: 'musica' | 'buque' | 'decoracao' | 'tudo') {
    if (!nomeNoiva.trim()) return alert('Por favor, informe seu nome.')
    if (!dataCasamento)    return alert('Por favor, informe a data do casamento.')

    const dataFormatada = new Date(dataCasamento + 'T12:00:00').toLocaleDateString('pt-BR')
    const cabecalho = `Olá Katia! 🌸 Sou ${nomeNoiva}${nomeNoivo ? ` e ${nomeNoivo}` : ''}, casamento dia ${dataFormatada}.\n` +
      (telefone ? `📱 ${telefone}\n` : '') + (igreja ? `⛪ ${igreja}\n` : '')

    const textoMusica = pacoteSelecionado ? (
      `\n🎵 *MÚSICA*\n` +
      `Pacote: ${PACOTES_MUSICA.find(p => p.id === pacoteSelecionado)?.label} — R$ ${valorPacote.toLocaleString('pt-BR')}\n` +
      (tradicional ? `Entrada tradicional: Noivo, Pais, Padrinhos, Noiva, Aliança, Canto da Ata e Final\n` : '') +
      (temEspecial ? `Entradas especiais: ${Array.from(entradasEspeciais).map(id => ENTRADAS_ESPECIAIS.find(e => e.id === id)?.label).join(', ')}\n` : '') +
      (selectedCanticos.size > 0 ? `Cânticos: ${canticos.filter(c => selectedCanticos.has(c.id)).map(c => c.name).join(', ')}\n` : '') +
      (combinacaoEscolhida ? `Leituras: ${COMBINACOES.find(c => c.id === combinacaoEscolhida)?.titulo}\n` : '') +
      `Subtotal música: R$ ${subtotalMusica.toLocaleString('pt-BR')}\n`
    ) : ''

    const textoBuque = buqueSelecionado ? (
      `\n💐 *BUQUÊ*\n` +
      `Buquê selecionado para análise\n` +
      (temDesconto ? `✨ Desconto de 10% aplicado por fechar junto!\n` : '') +
      (ganhaRoteiro ? `🎁 Roteiro da cerimônia GRATUITO!\n` : '')
    ) : ''

    const textoDecoracao = igrejaDec ? (
      `\n🌿 *DECORAÇÃO*\n` +
      `Igreja: ${IGREJAS.find(i => i.id === igrejaDec)?.label}\n` +
      (mosquitinho ? `Estilo: ${OPCOES_MOSQUITINHO.find(m => m.id === mosquitinho)?.label} — R$ ${mosquitinhoDados?.valorPorBanco.toFixed(2)}/banco\n` : '') +
      (espacamento ? `Espaçamento: ${ESPACAMENTO_BANCOS.find(e => e.id === espacamento)?.label} (${qtdBancosDecorados} bancos)\n` : '') +
      (estiloBanco ? `Acabamento: ${ESTILOS_BANCO.find(e => e.id === estiloBanco)?.label}\n` : '') +
      (adicionais.size > 0 ? `Adicionais: ${Array.from(adicionais).map(id => ADICIONAIS_DECORACAO.find(a => a.id === id)?.label).join(', ')}\n` : '') +
      `Subtotal decoração: R$ ${subtotalDecoracao.toFixed(2).replace('.', ',')}\n`
    ) : ''

    let mensagem = cabecalho
    if (tipo === 'musica')    mensagem += textoMusica
    if (tipo === 'buque')     mensagem += textoBuque
    if (tipo === 'decoracao') mensagem += textoDecoracao
    if (tipo === 'tudo')      mensagem += textoMusica + textoBuque + textoDecoracao

    mensagem += `\nGostaria de conversar sobre os detalhes! 🤍`
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`, '_blank')
  }

  // ── Render ──
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #1a0a3d 0%, #2e1065 200px, #faf9f6 400px)' }}>

      {/* Header */}
      <header className="text-center pt-10 pb-8 px-4">
        <Link href="/" className="inline-flex items-center gap-1 text-white/50 text-xs font-body mb-6 hover:text-white/80 transition">
          <ArrowLeft className="w-3 h-3" /> Voltar
        </Link>
        <div className="flex justify-center mb-3">
          <div className="w-14 h-14 rounded-full border-2 border-dourado-400 flex items-center justify-center shadow-lg">
            <Heart className="w-7 h-7 fill-dourado-400 text-dourado-400" />
          </div>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-white mb-1">Monte sua</h1>
        <h1 className="font-display text-4xl md:text-5xl text-shimmer mb-4">Cerimônia</h1>
        <div className="max-w-sm mx-auto bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-4 border border-white/20">
          <p className="text-white font-body text-sm leading-relaxed">
            Parabéns por esse momento tão especial! 🤍 Uma união abençoada por Deus, uma família que nasce cheia de amor e fé.
          </p>
          <p className="text-white/80 font-body text-sm mt-1">Vamos juntas tornar esse dia inesquecível? ✨</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 pb-32 space-y-6">

        {/* ── 1. DADOS DA NOIVA ── */}
        <div className="card-elegante bg-white p-6">
          <h2 className="font-display text-xl text-roxo-800 mb-4 flex items-center gap-2">
            <Send className="w-5 h-5 text-dourado-500" /> Seus dados
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Nome da Noiva *</label>
              <input className="input-elegante" placeholder="Digite seu nome completo" value={nomeNoiva} onChange={e => setNomeNoiva(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Nome do Noivo</label>
              <input className="input-elegante" placeholder="Digite o nome completo do noivo" value={nomeNoivo} onChange={e => setNomeNoivo(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Telefone / WhatsApp *</label>
              <input className="input-elegante" placeholder="(44) 99999-9999" value={telefone} onChange={e => setTelefone(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Data do casamento *</label>
              <input type="date" className="input-elegante" value={dataCasamento} onChange={e => setDataCasamento(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-body text-gray-600 mb-1">Igreja onde será a cerimônia</label>
              <input className="input-elegante" placeholder="Ex: Catedral de Umuarama" value={igreja} onChange={e => setIgreja(e.target.value)} />
            </div>
          </div>
        </div>

        {/* ── 2. ENTRADA ── */}
        <div className="card-elegante bg-white p-6">
          <h2 className="font-display text-xl text-roxo-800 mb-2">🚶 Como será sua entrada?</h2>

          {/* Tradicional */}
          <div
            onClick={() => setTradicional(!tradicional)}
            style={tradicional ? { borderColor: '#7c3aed', background: '#f5f3ff' } : { borderColor: '#e5e7eb', background: '#fff' }}
            className="border-2 rounded-2xl p-4 cursor-pointer transition mb-3"
          >
            <div className="flex items-center gap-3 mb-1">
              <div style={{
                width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                border: tradicional ? '2px solid #7c3aed' : '2px solid #9ca3af',
                background: tradicional ? '#7c3aed' : '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {tradicional && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
              </div>
              <p className="font-display text-base text-roxo-800">Entrada Tradicional</p>
            </div>
            {tradicional && (
              <div className="mt-2 ml-8 flex flex-wrap gap-2">
                {MOMENTOS_TRADICIONAL.map((m, i) => (
                  <span key={i} className="text-xs font-body px-3 py-1 rounded-full bg-roxo-100 text-roxo-700 font-medium">
                    {i + 1}. {m}
                  </span>
                ))}
                <p className="w-full text-xs font-body text-gray-400 mt-1">Total: ~10 cânticos</p>
              </div>
            )}
          </div>

          {/* Entradas especiais */}
          <p className="text-sm font-body text-gray-500 mb-2">✨ Deseja acrescentar entradas especiais?</p>
          <div className="space-y-2">
            {ENTRADAS_ESPECIAIS.map(e => (
              <label key={e.id} className="flex items-center gap-3 cursor-pointer p-2 rounded-xl hover:bg-gray-50 transition">
                <input type="checkbox" checked={entradasEspeciais.has(e.id)} onChange={() => toggleEntrada(e.id)} className="w-4 h-4" />
                <span className="font-body text-sm text-gray-700">{e.label}</span>
              </label>
            ))}
          </div>
          {temEspecial && (
            <div className="mt-3 p-3 rounded-xl" style={{ background: '#fffbea', borderColor: '#b8860b33', border: '1px solid' }}>
              <p className="text-xs font-body" style={{ color: '#b8860b' }}>
                🌸 Após enviar, a Katia entrará em contato para alinhar todos os detalhes das entradas especiais.
              </p>
            </div>
          )}
        </div>

        {/* ── 3. PACOTES MÚSICA ── */}
        <div>
          <h2 className="font-display text-xl text-roxo-800 mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-dourado-500" /> Pacotes de Canto Cerimonial Religioso
          </h2>
          <div className="space-y-3">
            {PACOTES_MUSICA.map(p => {
              const sel = pacoteSelecionado === p.id
              return (
                <button key={p.id} type="button" onClick={() => setPacoteSelecionado(p.id)}
                  style={sel ? { borderColor: '#b8860b', background: '#fffbea' } : { borderColor: '#e5e7eb', background: '#fff' }}
                  className="w-full text-left p-4 rounded-2xl border-2 transition-all shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                      border: sel ? '2px solid #b8860b' : '2px solid #9ca3af',
                      background: sel ? '#b8860b' : '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {sel && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                    </div>
                    <div className="flex-1">
                      <p className="font-display text-base text-roxo-800">{p.label}</p>
                      <p className="font-body text-sm font-bold mt-0.5" style={{ color: '#b8860b' }}>R$ {p.valor.toLocaleString('pt-BR')}</p>
                    </div>
                    {sel && <span className="text-xs font-body px-2 py-0.5 rounded-full font-bold" style={{ background: '#b8860b', color: '#fff' }}>✓ Selecionado</span>}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Subtotal música */}
          {pacoteSelecionado && (
            <div className="mt-3 p-4 rounded-2xl border" style={{ background: '#f5f3ff', borderColor: '#7c3aed33' }}>
              <p className="font-body text-sm text-roxo-800">
                🎵 Subtotal Música: <span className="font-bold text-base">R$ {subtotalMusica.toLocaleString('pt-BR')}</span>
              </p>
            </div>
          )}
        </div>

        {/* ── 4. CÂNTICOS ── */}
        <div className="card-elegante bg-white overflow-hidden">
          <button type="button"
            onClick={() => setSecaoAberta(secaoAberta === 'canticos' ? null : 'canticos')}
            className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3">
              <Music className="w-5 h-5 text-roxo-500" />
              <h2 className="font-display text-xl text-roxo-800">Cânticos</h2>
              {selectedCanticos.size > 0 && (
                <span className="bg-roxo-100 text-roxo-700 text-xs font-body px-2 py-0.5 rounded-full font-bold">{selectedCanticos.size} selecionados</span>
              )}
            </div>
            {secaoAberta === 'canticos' ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
          </button>
          {secaoAberta === 'canticos' && (
            <div className="px-4 pb-4">
              <hr className="gold-divider mb-4" />
              {canticos.length === 0
                ? <p className="text-center text-gray-400 font-body text-sm py-6">Nenhum cântico cadastrado ainda.</p>
                : (
                  <div className="space-y-2">
                    {canticos.map(c => {
                      const marcado = selectedCanticos.has(c.id)
                      return (
                        <div key={c.id}>
                          <div onClick={() => toggleCantico(c.id)}
                            style={marcado ? { borderColor: '#7c3aed', background: '#f5f3ff' } : { borderColor: '#e5e7eb', background: '#fff' }}
                            className="flex items-center gap-3 p-3 rounded-xl border-2 transition cursor-pointer select-none"
                          >
                            <div style={{
                              width: 20, height: 20, borderRadius: 4, flexShrink: 0,
                              border: marcado ? '2px solid #7c3aed' : '2px solid #9ca3af',
                              background: marcado ? '#7c3aed' : '#fff',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {marcado && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                            </div>
                            <span className="flex-1 font-body text-sm text-gray-800 font-medium">{c.name}</span>
                            <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                              {c.type === 'Salmo Responsorial' && (
                                <button type="button" onClick={() => setSalmoLetraAberto(salmoLetraAberto === c.id ? null : c.id)}
                                  className="flex items-center gap-1 text-xs font-body px-2.5 py-1 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition">
                                  <FileText className="w-3 h-3" /> Letra
                                </button>
                              )}
                              {c.audioUrl && (
                                <a href={c.audioUrl} target="_blank" rel="noreferrer"
                                  className="flex items-center gap-1 text-xs font-body px-2.5 py-1 rounded-lg bg-roxo-100 text-roxo-700 hover:bg-roxo-200 transition">
                                  <Play className="w-3 h-3" /> Ouvir
                                </a>
                              )}
                              {c.videoUrl && (
                                <a href={c.videoUrl} target="_blank" rel="noreferrer"
                                  className="flex items-center gap-1 text-xs font-body px-2.5 py-1 rounded-lg bg-dourado-100 text-dourado-800 hover:bg-dourado-200 transition">
                                  <Video className="w-3 h-3" /> Ver
                                </a>
                              )}
                            </div>
                          </div>
                          {salmoLetraAberto === c.id && (
                            <div className="mt-1 mx-2 p-4 bg-green-50 rounded-xl border border-green-200">
                              <p className="text-xs font-body font-bold text-green-700 mb-2 uppercase tracking-wide">🎶 Letra do Salmo</p>
                              {(c as any).letra
                                ? <p className="text-sm font-body text-gray-700 leading-relaxed whitespace-pre-line">{(c as any).letra}</p>
                                : <p className="text-sm font-body text-gray-400 italic">Letra será adicionada em breve. 🌸</p>
                              }
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
            </div>
          )}
        </div>

        {/* ── 5. LEITURAS ── */}
        <div className="card-elegante bg-white overflow-hidden">
          <button type="button"
            onClick={() => setSecaoAberta(secaoAberta === 'leituras' ? null : 'leituras')}
            className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-dourado-600" />
              <h2 className="font-display text-xl text-roxo-800">Leituras da Cerimônia Religiosa</h2>
              {combinacaoEscolhida && <span className="bg-dourado-100 text-dourado-800 text-xs font-body px-2 py-0.5 rounded-full font-bold">✓ Escolhida</span>}
            </div>
            {secaoAberta === 'leituras' ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
          </button>
          {secaoAberta === 'leituras' && (
            <div className="px-4 pb-4">
              <hr className="gold-divider mb-3" />
              <p className="text-gray-500 text-xs font-body text-center mb-3">✨ Combinações sugeridas — leitura e evangelho que se completam</p>
              <div className="space-y-3 mb-5">
                {COMBINACOES.map(c => {
                  const sel = combinacaoEscolhida === c.id
                  return (
                    <button key={c.id} type="button"
                      onClick={() => setCombinacaoEscolhida(sel ? null : c.id)}
                      style={sel ? { borderColor: '#b8860b', background: '#fffbea' } : { borderColor: '#e5e7eb', background: '#fff' }}
                      className="w-full text-left p-4 rounded-xl border-2 transition-all"
                    >
                      <p className="font-display text-sm text-roxo-800 mb-2">{c.titulo}</p>
                      <p className="font-body text-xs text-gray-600"><span className="font-bold">📖 Leitura:</span> {c.leitura} — <span className="italic">{c.leituraDesc}</span></p>
                      <p className="font-body text-xs text-gray-600 mt-1"><span className="font-bold">✝️ Evangelho:</span> {c.evangelho} — <span className="italic">{c.evangelhoDesc}</span></p>
                      {sel && <p className="text-xs font-bold mt-2" style={{ color: '#b8860b' }}>✓ Selecionada</p>}
                    </button>
                  )
                })}
              </div>

              {/* Seleção individual pelo admin */}
              {TIPOS_LEITURA.some(t => leiturasPorTipo(t).length > 0) && (
                <>
                  <p className="text-gray-400 text-xs font-body text-center mb-3">— ou escolha individualmente —</p>
                  <div className="space-y-5">
                    {TIPOS_LEITURA.map(tipo => {
                      const opcoes = leiturasPorTipo(tipo)
                      if (opcoes.length === 0) return null
                      return (
                        <div key={tipo} className={`rounded-xl border p-4 ${TIPO_COR[tipo]}`}>
                          <h3 className="font-display text-base text-roxo-800 mb-3">{TIPO_EMOJI[tipo]} {tipo}</h3>
                          <div className="space-y-2">
                            {opcoes.map(l => (
                              <div key={l.id}>
                                <label className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${selectedLeituras[tipo] === l.id ? 'bg-white shadow-sm ring-2 ring-dourado-400' : 'hover:bg-white/70'}`}>
                                  <input type="radio" name={tipo} value={l.id} checked={selectedLeituras[tipo] === l.id} onChange={() => selecionarLeitura(tipo, l.id)} />
                                  <span className="flex-1 font-body text-sm text-gray-800">{l.name}</span>
                                </label>
                                {selectedLeituras[tipo] === l.id && l.significado && (
                                  <div className="mt-2 mx-3 p-3 bg-white/80 rounded-xl border border-dourado-200">
                                    <p className="text-xs font-body font-bold text-dourado-700 mb-1 uppercase tracking-wide">✨ Por que esta leitura?</p>
                                    <p className="text-sm font-body text-gray-700 leading-relaxed">{l.significado}</p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* ── BOTÃO ENVIAR MÚSICA ── */}
        <div className="space-y-3">
          <p className="text-center text-base font-body text-gray-500 font-medium">
            🎵 Pronta com as escolhas de música? Envie para a Katia!
          </p>
          <button type="button" onClick={() => enviar('musica')}
            className="w-full py-5 rounded-2xl text-white font-display text-xl flex items-center justify-center gap-3 shadow-xl transition active:scale-95"
            style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
          >
            <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Enviar Orçamento de Música
          </button>
        </div>

        {/* ── DIVISOR ── */}
        <div className="flex items-center gap-3 py-2">
          <div className="flex-1 h-px bg-dourado-200" />
          <span className="text-dourado-500 text-sm font-body">💐 Buquê</span>
          <div className="flex-1 h-px bg-dourado-200" />
        </div>

        {/* ── 6. BUQUÊ ── */}
        <div className="card-elegante bg-white p-6">
          <h2 className="font-display text-xl text-roxo-800 mb-1 flex items-center gap-2">
            <Flower className="w-5 h-5 text-pink-400" /> Buquês
          </h2>
          <p className="text-xs font-body text-gray-400 mb-4">
            Fotos dos buquês disponíveis serão exibidas aqui em breve. 🌸
          </p>

          {/* Desconto e roteiro */}
          <div className="space-y-2 mb-4">
            {(fechouMusica || fechouDecoracao) && (
              <div className="p-3 rounded-xl border" style={{ background: '#f0fdf4', borderColor: '#86efac' }}>
                <p className="text-sm font-body text-green-700 font-medium">
                  🎉 Você tem <span className="font-bold">10% de desconto</span> no buquê por fechar {fechouMusica ? 'música' : 'decoração'} comigo!
                </p>
              </div>
            )}
            {ganhaRoteiro && (
              <div className="p-3 rounded-xl border" style={{ background: '#fdf4ff', borderColor: '#d8b4fe' }}>
                <p className="text-sm font-body text-purple-700 font-medium">
                  🎁 <span className="font-bold">Roteiro da cerimônia GRATUITO!</span> Por fechar música + buquê juntos.
                </p>
              </div>
            )}
          </div>

          <div className="p-4 rounded-xl border border-dourado-200 bg-dourado-50 text-center">
            <Camera className="w-8 h-8 text-dourado-400 mx-auto mb-2" />
            <p className="font-body text-sm text-gray-600">Fotos dos buquês serão adicionadas em breve pelo admin.</p>
            <p className="font-body text-xs text-gray-400 mt-1">⚠️ Os valores são variáveis conforme a época do ano (datas comemorativas podem influenciar os preços das flores).</p>
          </div>
        </div>

        {/* ── BOTÃO ENVIAR BUQUÊ ── */}
        <button type="button" onClick={() => enviar('buque')}
          className="w-full py-5 rounded-2xl text-white font-display text-xl flex items-center justify-center gap-3 shadow-xl transition active:scale-95"
          style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
        >
          <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Enviar Interesse em Buquê
        </button>

        {/* ── DIVISOR ── */}
        <div className="flex items-center gap-3 py-2">
          <div className="flex-1 h-px bg-dourado-200" />
          <span className="text-dourado-500 text-sm font-body">🌿 Decoração</span>
          <div className="flex-1 h-px bg-dourado-200" />
        </div>

        {/* ── 7. DECORAÇÃO ── */}
        <div className="card-elegante bg-white p-6">
          <h2 className="font-display text-xl text-roxo-800 mb-4">🌿 Decoração dos Bancos</h2>

          {/* Igreja */}
          <p className="text-sm font-body text-gray-600 mb-2 font-medium">1. Escolha sua igreja:</p>
          <div className="space-y-2 mb-5">
            {IGREJAS.map(ig => {
              const sel = igrejaDec === ig.id
              return (
                <button key={ig.id} type="button" onClick={() => setIgrejaDec(ig.id)}
                  style={sel ? { borderColor: '#b8860b', background: '#fffbea' } : { borderColor: '#e5e7eb', background: '#fff' }}
                  className="w-full text-left p-3 rounded-xl border-2 transition-all flex items-center gap-3"
                >
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                    border: sel ? '2px solid #b8860b' : '2px solid #9ca3af',
                    background: sel ? '#b8860b' : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {sel && <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }} />}
                  </div>
                  <div>
                    <p className="font-body text-sm text-gray-800 font-medium">{ig.label}</p>
                    <p className="font-body text-xs text-gray-400">{ig.bancos} bancos</p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Estilo Mosquitinho */}
          <p className="text-sm font-body text-gray-600 mb-2 font-medium">2. Escolha o estilo de decoração:</p>
          <div className="space-y-2 mb-5">
            {OPCOES_MOSQUITINHO.map(m => {
              const sel = mosquitinho === m.id
              return (
                <button key={m.id} type="button" onClick={() => setMosquitinho(m.id)}
                  style={sel ? { borderColor: '#7c3aed', background: '#f5f3ff' } : { borderColor: '#e5e7eb', background: '#fff' }}
                  className="w-full text-left p-3 rounded-xl border-2 transition-all flex items-center gap-3"
                >
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                    border: sel ? '2px solid #7c3aed' : '2px solid #9ca3af',
                    background: sel ? '#7c3aed' : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {sel && <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }} />}
                  </div>
                  <div className="flex-1">
                    <p className="font-body text-sm text-gray-800 font-medium">{m.label}</p>
                    <p className="font-body text-xs text-gray-400">{m.desc}</p>
                  </div>
                  <p className="font-body text-sm font-bold" style={{ color: '#7c3aed' }}>
                    R$ {m.valorPorBanco.toFixed(2).replace('.', ',')}/banco
                  </p>
                </button>
              )
            })}
          </div>

          {/* Acabamento banco */}
          <p className="text-sm font-body text-gray-600 mb-2 font-medium">3. Acabamento no banco:</p>
          <div className="space-y-2 mb-5">
            {ESTILOS_BANCO.map(e => {
              const sel = estiloBanco === e.id
              return (
                <button key={e.id} type="button" onClick={() => setEstiloBanco(e.id)}
                  style={sel ? { borderColor: '#b8860b', background: '#fffbea' } : { borderColor: '#e5e7eb', background: '#fff' }}
                  className="w-full text-left p-3 rounded-xl border-2 transition-all flex items-center gap-3"
                >
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                    border: sel ? '2px solid #b8860b' : '2px solid #9ca3af',
                    background: sel ? '#b8860b' : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {sel && <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }} />}
                  </div>
                  <div>
                    <p className="font-body text-sm text-gray-800 font-medium">{e.label}</p>
                    <p className="font-body text-xs text-gray-400">{e.desc}</p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Espaçamento */}
          <p className="text-sm font-body text-gray-600 mb-2 font-medium">4. Espaçamento entre bancos decorados:</p>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {ESPACAMENTO_BANCOS.map(e => {
              const sel = espacamento === e.id
              return (
                <button key={e.id} type="button" onClick={() => setEspacamento(e.id)}
                  style={sel ? { borderColor: '#b8860b', background: '#fffbea' } : { borderColor: '#e5e7eb', background: '#fff' }}
                  className="p-3 rounded-xl border-2 transition-all text-center"
                >
                  <p className="font-body text-sm font-medium text-gray-800">{e.label}</p>
                  {sel && igrejaDados && <p className="text-xs text-dourado-700 mt-1 font-bold">{qtdBancosDecorados} bancos</p>}
                </button>
              )
            })}
          </div>

          {/* Subtotal bancos */}
          {valorBancos > 0 && (
            <div className="p-3 rounded-xl mb-5" style={{ background: '#f5f3ff', border: '1px solid #7c3aed33' }}>
              <p className="font-body text-sm text-roxo-800">
                🌿 {qtdBancosDecorados} bancos × R$ {mosquitinhoDados?.valorPorBanco.toFixed(2).replace('.', ',')} =
                <span className="font-bold"> R$ {valorBancos.toFixed(2).replace('.', ',')}</span>
              </p>
            </div>
          )}

          {/* Adicionais */}
          <p className="text-sm font-body text-gray-600 mb-3 font-medium">5. Adicionais:</p>
          <div className="space-y-2">
            {ADICIONAIS_DECORACAO.map(a => (
              <label key={a.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 cursor-pointer hover:bg-gray-50 transition">
                <div className="flex items-center gap-3">
                  <input type="checkbox" checked={adicionais.has(a.id)} onChange={() => toggleAdicional(a.id)} className="w-4 h-4" />
                  <span className="font-body text-sm text-gray-700">{a.label}</span>
                </div>
                <span className="font-body text-sm font-bold" style={{ color: '#b8860b' }}>R$ {a.valor.toLocaleString('pt-BR')}</span>
              </label>
            ))}
          </div>

          {/* Subtotal decoração */}
          {subtotalDecoracao > 0 && (
            <div className="mt-4 p-4 rounded-2xl border" style={{ background: '#f0fdf4', borderColor: '#86efac' }}>
              <p className="font-body text-sm text-green-800">
                🌿 Subtotal Decoração: <span className="font-bold text-base">R$ {subtotalDecoracao.toFixed(2).replace('.', ',')}</span>
              </p>
            </div>
          )}
        </div>

        {/* ── BOTÃO ENVIAR DECORAÇÃO ── */}
        <button type="button" onClick={() => enviar('decoracao')}
          className="w-full py-5 rounded-2xl text-white font-display text-xl flex items-center justify-center gap-3 shadow-xl transition active:scale-95"
          style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
        >
          <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Enviar Orçamento de Decoração
        </button>

        {/* ── BOTÃO ENVIAR TUDO ── */}
        <div className="flex items-center gap-3 py-2">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-xs font-body">ou envie tudo de uma vez</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        <button type="button" onClick={() => enviar('tudo')}
          className="w-full py-4 rounded-2xl font-display text-lg flex items-center justify-center gap-3 shadow transition active:scale-95 border-2"
          style={{ borderColor: '#25d366', color: '#128c7e', background: '#f0fdf4' }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#128c7e"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Enviar Tudo de Uma Vez
        </button>

        <p className="text-center text-xs font-body text-gray-400 pb-4">
          🌸 Após enviar, a Katia entrará em contato para confirmar todos os detalhes com você.
        </p>

      </div>
    </div>
  )
}
