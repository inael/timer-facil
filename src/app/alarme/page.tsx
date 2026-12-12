'use client'

import { useState, useEffect, useRef } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

interface Alarm {
  id: number
  time: string
  label: string
  active: boolean
  triggered: boolean
}

export default function Alarme() {
  const [alarms, setAlarms] = useState<Alarm[]>([])
  const [newTime, setNewTime] = useState('')
  const [newLabel, setNewLabel] = useState('')
  const [currentTime, setCurrentTime] = useState('')
  const audioRef = useRef<AudioContext | null>(null)
  const ringingRef = useRef<OscillatorNode | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const hhmm = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: false })
      setCurrentTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }))

      setAlarms(prev => prev.map(a => {
        if (a.active && !a.triggered && a.time === hhmm) {
          playAlarm()
          return { ...a, triggered: true }
        }
        return a
      }))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const playAlarm = () => {
    try {
      const ctx = new AudioContext()
      audioRef.current = ctx
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      gain.gain.value = 0.4
      osc.start()
      ringingRef.current = osc
      setTimeout(() => { try { osc.stop(); ctx.close() } catch {} }, 10000)
    } catch {}
  }

  const stopAlarm = () => {
    try {
      ringingRef.current?.stop()
      audioRef.current?.close()
    } catch {}
  }

  const addAlarm = () => {
    if (!newTime) return
    setAlarms(prev => [...prev, { id: Date.now(), time: newTime, label: newLabel || `Alarme ${prev.length + 1}`, active: true, triggered: false }])
    setNewTime('')
    setNewLabel('')
  }

  const removeAlarm = (id: number) => setAlarms(prev => prev.filter(a => a.id !== id))
  const toggleAlarm = (id: number) => setAlarms(prev => prev.map(a => a.id === id ? { ...a, active: !a.active, triggered: false } : a))

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'Alarme Online Gratis', url: 'https://timer.itbooster.com.br/alarme',
    applicationCategory: 'UtilityApplication', operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Alarme Online' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Alarme Online Gratis</h1>
        <p className="text-center text-gray-500 mb-8">Defina alarmes sonoros. Funciona no navegador.</p>

        <div className="text-center mb-8">
          <div className="font-mono text-5xl md:text-6xl font-bold text-primary-600">{currentTime}</div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 className="font-semibold text-gray-700 mb-3">Novo alarme</h3>
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <label className="block text-sm text-gray-600 mb-1">Horario</label>
              <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" />
            </div>
            <div className="flex-1">
              <label className="block text-sm text-gray-600 mb-1">Nome (opcional)</label>
              <input type="text" value={newLabel} onChange={e => setNewLabel(e.target.value)} placeholder="Ex: Reuniao" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" />
            </div>
            <button onClick={addAlarm} className="px-5 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">Adicionar</button>
          </div>
        </div>

        {alarms.some(a => a.triggered) && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center justify-between animate-pulse">
            <span className="text-red-600 font-semibold text-lg">🔔 Alarme tocando!</span>
            <button onClick={stopAlarm} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Parar</button>
          </div>
        )}

        <div className="space-y-3">
          {alarms.map(alarm => (
            <div key={alarm.id} className={`bg-white rounded-xl border p-4 flex items-center justify-between ${alarm.triggered ? 'border-red-300 bg-red-50' : 'border-gray-100'}`}>
              <div className="flex items-center gap-3">
                <button onClick={() => toggleAlarm(alarm.id)} className={`w-10 h-6 rounded-full relative transition-colors ${alarm.active ? 'bg-primary-500' : 'bg-gray-300'}`}>
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${alarm.active ? 'left-[18px]' : 'left-0.5'}`} />
                </button>
                <div>
                  <span className="font-mono text-xl font-bold text-gray-900">{alarm.time}</span>
                  <span className="ml-2 text-sm text-gray-500">{alarm.label}</span>
                </div>
              </div>
              <button onClick={() => removeAlarm(alarm.id)} className="text-gray-400 hover:text-red-500 text-lg">✕</button>
            </div>
          ))}
          {alarms.length === 0 && <p className="text-center text-gray-400 py-8">Nenhum alarme definido. Adicione um acima.</p>}
        </div>

        <MultiAd slot="1982393284" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como funciona o alarme online</h2>
          <p>Defina o horario desejado e um som sera emitido quando o momento chegar. Voce pode criar multiplos alarmes com nomes diferentes e ativa-los ou desativa-los individualmente.</p>
          <p>Importante: o alarme funciona apenas enquanto a aba do navegador estiver aberta. Para despertadores noturnos, recomendamos usar o alarme nativo do celular. O alarme online e ideal para lembretes durante o dia enquanto voce trabalha no computador.</p>
          <h3 className="text-lg font-semibold">Veja tambem</h3>
          <ul>
            <li><a href="/pomodoro" className="text-primary-600">Timer Pomodoro</a> - sessoes de trabalho com alertas automaticos</li>
            <li><a href="/contagem-regressiva" className="text-primary-600">Contagem Regressiva</a> - conte ate uma data</li>
          </ul>
        </section>
      </div>
    </>
  )
}
