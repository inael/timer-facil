'use client'

import { useState } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

interface Entry { entrada: string; saida: string; almoco: string }

export default function CalculadoraHoras() {
  const [entries, setEntries] = useState<Entry[]>([{ entrada: '08:00', saida: '17:00', almoco: '01:00' }])
  const [mode, setMode] = useState<'ponto' | 'soma'>('ponto')
  const [hoursToAdd, setHoursToAdd] = useState([{ h: '', m: '' }])

  const addEntry = () => setEntries([...entries, { entrada: '08:00', saida: '17:00', almoco: '01:00' }])
  const removeEntry = (i: number) => setEntries(entries.filter((_, idx) => idx !== i))
  const updateEntry = (i: number, field: keyof Entry, val: string) => {
    const newEntries = [...entries]
    newEntries[i] = { ...newEntries[i], [field]: val }
    setEntries(newEntries)
  }

  const timeToMinutes = (t: string) => {
    const [h, m] = t.split(':').map(Number)
    return (h || 0) * 60 + (m || 0)
  }

  const minutesToStr = (mins: number) => {
    const h = Math.floor(Math.abs(mins) / 60)
    const m = Math.abs(mins) % 60
    return `${mins < 0 ? '-' : ''}${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
  }

  const totalPonto = entries.reduce((sum, e) => {
    const worked = timeToMinutes(e.saida) - timeToMinutes(e.entrada) - timeToMinutes(e.almoco)
    return sum + Math.max(0, worked)
  }, 0)

  const addHourEntry = () => setHoursToAdd([...hoursToAdd, { h: '', m: '' }])
  const totalSoma = hoursToAdd.reduce((sum, e) => sum + (parseInt(e.h || '0') * 60) + parseInt(e.m || '0'), 0)

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'Calculadora de Horas Trabalhadas Online', url: 'https://timer.itbooster.com.br/calculadora-horas',
    applicationCategory: 'UtilityApplication', operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Calculadora de Horas' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Calculadora de Horas Trabalhadas</h1>
        <p className="text-center text-gray-500 mb-6">Calcule horas trabalhadas com entrada, saida e almoco.</p>

        <div className="flex justify-center gap-2 mb-6">
          <button onClick={() => setMode('ponto')} className={`px-4 py-2 rounded-full text-sm font-medium ${mode === 'ponto' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
            Controle de Ponto
          </button>
          <button onClick={() => setMode('soma')} className={`px-4 py-2 rounded-full text-sm font-medium ${mode === 'soma' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
            Somar Horas
          </button>
        </div>

        {mode === 'ponto' ? (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            {entries.map((e, i) => (
              <div key={i} className="grid grid-cols-4 gap-3 items-end mb-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Entrada</label>
                  <input type="time" value={e.entrada} onChange={ev => updateEntry(i, 'entrada', ev.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Saida</label>
                  <input type="time" value={e.saida} onChange={ev => updateEntry(i, 'saida', ev.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Almoco</label>
                  <input type="time" value={e.almoco} onChange={ev => updateEntry(i, 'almoco', ev.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:ring-2 focus:ring-primary-500" />
                </div>
                <button onClick={() => removeEntry(i)} className="text-gray-400 hover:text-red-500 pb-2">✕</button>
              </div>
            ))}
            <button onClick={addEntry} className="text-primary-600 text-sm font-medium hover:underline">+ Adicionar dia</button>
            <div className="mt-6 p-4 bg-primary-50 rounded-xl text-center">
              <p className="text-sm text-gray-600">Total de horas</p>
              <p className="font-mono text-4xl font-bold text-primary-600">{minutesToStr(totalPonto)}</p>
              <p className="text-xs text-gray-500 mt-1">{(totalPonto / 60).toFixed(1)} horas decimais</p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            {hoursToAdd.map((e, i) => (
              <div key={i} className="flex gap-3 items-center mb-3">
                <input type="number" min="0" placeholder="Horas" value={e.h} onChange={ev => { const n = [...hoursToAdd]; n[i] = { ...n[i], h: ev.target.value }; setHoursToAdd(n) }} className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                <span className="text-gray-400">h</span>
                <input type="number" min="0" max="59" placeholder="Min" value={e.m} onChange={ev => { const n = [...hoursToAdd]; n[i] = { ...n[i], m: ev.target.value }; setHoursToAdd(n) }} className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                <span className="text-gray-400">min</span>
                {hoursToAdd.length > 1 && <button onClick={() => setHoursToAdd(hoursToAdd.filter((_, idx) => idx !== i))} className="text-gray-400 hover:text-red-500">✕</button>}
              </div>
            ))}
            <button onClick={addHourEntry} className="text-primary-600 text-sm font-medium hover:underline">+ Adicionar</button>
            <div className="mt-6 p-4 bg-primary-50 rounded-xl text-center">
              <p className="text-sm text-gray-600">Total</p>
              <p className="font-mono text-4xl font-bold text-primary-600">{minutesToStr(totalSoma)}</p>
            </div>
          </div>
        )}

        <MultiAd slot="7043148278" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como calcular horas trabalhadas</h2>
          <p>No modo &quot;Controle de Ponto&quot;, insira os horarios de entrada, saida e duracao do almoco para cada dia. A calculadora desconta automaticamente o intervalo e soma todas as horas. Ideal para freelancers, autonomos e quem precisa controlar banco de horas.</p>
          <p>No modo &quot;Somar Horas&quot;, adicione parcelas de horas e minutos livremente. Util para somar horas de projetos diferentes ou calcular totais de atividades diversas.</p>
          <p>O resultado mostra tanto o formato horas:minutos quanto horas decimais (ex: 8h30 = 8.5), que e o formato usado em folhas de pagamento e planilhas.</p>
          <h3 className="text-lg font-semibold">Veja tambem</h3>
          <ul>
            <li><a href="/cronometro" className="text-primary-600">Cronometro Online</a> - cronometre atividades em tempo real</li>
            <li><a href="/pomodoro" className="text-primary-600">Timer Pomodoro</a> - organize seu trabalho em blocos</li>
          </ul>
        </section>
      </div>
    </>
  )
}
