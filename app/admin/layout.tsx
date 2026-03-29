'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Music, BookOpen, Package, LogOut, Menu, X, Flower, Sparkles } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter()
  const pathname = usePathname()
  const [authed,   setAuthed]   = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const ok = localStorage.getItem('cerimonia_admin') === 'true'
    if (!ok) router.replace('/')
    else setAuthed(true)
  }, [router])

  function sair() {
    localStorage.removeItem('cerimonia_admin')
    router.replace('/')
  }

  if (!authed) return (
    <div className="min-h-screen bg-ornamental flex items-center justify-center">
      <p className="text-white font-display text-xl">Verificando acesso...</p>
    </div>
  )

  const tabs = [
    { href: '/admin/canticos',  label: 'Cânticos',          icon: Music     },
    { href: '/admin/leituras',  label: 'Leituras',          icon: BookOpen  },
    { href: '/admin/buques',    label: 'Buquês',            icon: Flower    },
    { href: '/admin/decoracao', label: 'Decoração',         icon: Sparkles  },
    { href: '/admin/pacotes',   label: 'Pacotes',           icon: Package   },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-roxo-800 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl text-dourado-300">Olhare Liturgia</span>
            <span className="text-white/40 hidden md:block">|</span>
            <span className="text-white/60 text-sm hidden md:block font-body">Painel Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={sair}
              className="flex items-center gap-1 text-white/70 hover:text-white text-sm font-body px-3 py-1 rounded-lg hover:bg-white/10 transition">
              <LogOut className="w-4 h-4" /> <span className="hidden md:block">Sair</span>
            </button>
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Abas desktop */}
        <div className="hidden md:flex max-w-5xl mx-auto px-4 gap-1 pb-0">
          {tabs.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-body rounded-t-lg transition ${
                pathname === href
                  ? 'bg-white text-roxo-800 font-bold'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>

        {/* Menu mobile */}
        {menuOpen && (
          <div className="md:hidden bg-roxo-900 px-4 py-3 flex flex-col gap-2">
            {tabs.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm ${
                  pathname === href ? 'bg-white text-roxo-800 font-bold' : 'text-white/80'
                }`}
              >
                <Icon className="w-4 h-4" />{label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Conteúdo */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
