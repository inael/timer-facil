'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

type Mode = 'work' | 'break' | 'longBreak'

const DEFAULTS = { work: 25 * 60, break: 5 * 60, longBreak: 15 * 60 }

export default function Pomodoro() {
  const [mode, setMode] = useState<Mode>('work')
  const [timeLeft, setTimeLeft] = useState(DEFAULTS.work)
  const [running, setRunning] = useState(false)
  const [completed, setCompleted] = useState(0)
  const [focusMode, setFocusMode] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const beep = useCallback(() => {
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 800
      gain.gain.value = 0.3
      osc.start()
      setTimeout(() => { osc.stop(); ctx.close() }, 500)
    } catch {}
  }, [])

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          beep()
          setRunning(false)
          if (mode === 'work') {
            const next = completed + 1
            setCompleted(next)
            if (next % 4 === 0) { setMode('longBreak'); return DEFAULTS.longBreak }
            setMode('break')
            return DEFAULTS.break
          }
          setMode('work')
          return DEFAULTS.work
        }
        return prev - 1
      })
    }, 1000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running, mode, completed, beep])

  const toggle = () => setRunning(!running)
  const reset = () => { setRunning(false); setTimeLeft(DEFAULTS[mode]) }
  const switchMode = (m: Mode) => { setRunning(false); setMode(m); setTimeLeft(DEFAULTS[m]) }

  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60
  const display = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  const pct = ((DEFAULTS[mode] - timeLeft) / DEFAULTS[mode]) * 100

  const modeColors = { work: 'from-red-500 to-red-600', break: 'from-green-500 to-green-600', longBreak: 'from-blue-500 to-blue-600' }
  const modeLabels = { work: 'Foco', break: 'Pausa', longBreak: 'Pausa Longa' }

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'Timer Pomodoro Online Gratis', url: 'https://timer.itbooster.com.br/pomodoro',
    applicationCategory: 'UtilityApplication', operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  }

  if (focusMode) {
    return (
      <div className="fixed inset-0 bg-gray-950 flex flex-col items-center justify-center z-50" onClick={() => setFocusMode(false)}>
        <p className="text-gray-500 text-sm mb-4">{modeLabels[mode]} - clique para sair</p>
        <div className="font-mono text-8xl md:text-9xl font-bold text-white">{display}</div>
        <div className="mt-8 flex gap-4">
          <button onClick={(e) => { e.stopPropagation(); toggle() }} className="px-8 py-3 bg-white/10 text-white rounded-full text-lg hover:bg-white/20">
            {running ? 'Pausar' : 'Iniciar'}
          </button>
        </div>
        <p className="text-gray-600 mt-6 text-sm">🍅 {completed} pomodoros</p>
      </div>
    )
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Timer Pomodoro' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Timer Pomodoro Online Gratis</h1>
        <p className="text-center text-gray-500 mb-6">25 min foco + 5 min pausa. Aumente sua produtividade.</p>

        <div className="flex justify-center gap-2 mb-6">
          {(['work', 'break', 'longBreak'] as Mode[]).map(m => (
            <button key={m} onClick={() => switchMode(m)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${mode === m ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}>
              {modeLabels[m]}
            </button>
          ))}
        </div>

        <div className={`bg-gradient-to-br ${modeColors[mode]} rounded-2xl p-8 text-white text-center shadow-lg`}>
          <p className="text-white/80 text-sm mb-2">{modeLabels[mode]}</p>
          <div className="font-mono text-7xl md:text-8xl font-bold mb-6">{display}</div>
          <div className="w-full bg-white/20 rounded-full h-2 mb-6">
            <div className="bg-white rounded-full h-2 transition-all duration-1000" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-center gap-3">
            <button onClick={toggle} className="px-8 py-3 bg-white/20 rounded-full font-semibold text-lg hover:bg-white/30 transition-colors">
              {running ? 'Pausar' : 'Iniciar'}
            </button>
            <button onClick={reset} className="px-6 py-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">Reset</button>
            <button onClick={() => setFocusMode(true)} className="px-6 py-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">🖥 Foco</button>
          </div>
        </div>

        <div className="text-center mt-4 text-gray-500">🍅 {completed} pomodoros completados</div>

        <MultiAd slot="7043148278" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">O que e a tecnica Pomodoro?</h2>
          <p>A tecnica Pomodoro foi criada por Francesco Cirillo nos anos 1980. O metodo divide o trabalho em blocos de 25 minutos chamados &quot;pomodoros&quot;, seguidos por pausas curtas de 5 minutos. Apos completar 4 pomodoros, faz-se uma pausa longa de 15 a 30 minutos.</p>
          <p>Estudos mostram que intervalos regulares melhoram a concentracao e reduzem a fadiga mental. O TimerFacil automatiza todo o ciclo: quando um pomodoro termina, o timer troca automaticamente para a pausa e vice-versa.</p>
          <p>O modo Foco escurece toda a tela e mostra apenas o timer, eliminando distracoes visuais. Ideal para sessoes de estudo intenso ou trabalho profundo.</p>
          <h3 className="text-lg font-semibold">Veja tambem</h3>
          <ul>
            <li><a href="/cronometro" className="text-primary-600">Cronometro Online</a> - para cronometrar atividades livres</li>
            <li><a href="/calculadora-horas" className="text-primary-600">Calculadora de Horas</a> - calcule total de horas trabalhadas</li>
          </ul>
        </section>
      </div>
    </>
  )
}
