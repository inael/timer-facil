'use client'

import Link from 'next/link'
import { useState } from 'react'

const tools = [
  { name: 'Cronometro', href: '/cronometro' },
  { name: 'Pomodoro', href: '/pomodoro' },
  { name: 'Contagem Regressiva', href: '/contagem-regressiva' },
  { name: 'Relogio Mundial', href: '/relogio-mundial' },
  { name: 'Alarme', href: '/alarme' },
  { name: 'Horas', href: '/calculadora-horas' },
  { name: 'Blog', href: '/blog' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass-header border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-600/20">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" />
              <path strokeLinecap="round" d="M12 6v6l4 2" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 text-lg">TimerFacil</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="px-3 py-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              {t.name}
            </Link>
          ))}
          <Link href="/cronometro" className="ml-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-orange-600/25 hover:-translate-y-0.5 transition-all">
            Usar Agora
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-4 pb-4">
          {tools.map(t => (
            <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block py-2.5 text-gray-600 hover:text-gray-900 transition-colors">
              {t.name}
            </Link>
          ))}
          <Link href="/cronometro" onClick={() => setOpen(false)} className="block mt-2 text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 text-white text-sm font-medium">
            Usar Agora
          </Link>
        </nav>
      )}
    </header>
  )
}