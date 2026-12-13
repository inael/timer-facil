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
    <header className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-gray-900">
          <span className="text-2xl">⏱</span> TimerFacil
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="px-3 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              {t.name}
            </Link>
          ))}
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600 hover:text-gray-900" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-4 pb-3">
          {tools.map(t => (
            <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block py-2.5 text-gray-600 hover:text-gray-900">
              {t.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
