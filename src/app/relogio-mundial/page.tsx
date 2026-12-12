'use client'

import { useState, useEffect } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

const CITIES = [
  { name: 'Sao Paulo', tz: 'America/Sao_Paulo', flag: '🇧🇷' },
  { name: 'Nova York', tz: 'America/New_York', flag: '🇺🇸' },
  { name: 'Londres', tz: 'Europe/London', flag: '🇬🇧' },
  { name: 'Paris', tz: 'Europe/Paris', flag: '🇫🇷' },
  { name: 'Toquio', tz: 'Asia/Tokyo', flag: '🇯🇵' },
  { name: 'Sydney', tz: 'Australia/Sydney', flag: '🇦🇺' },
  { name: 'Dubai', tz: 'Asia/Dubai', flag: '🇦🇪' },
  { name: 'Lisboa', tz: 'Europe/Lisbon', flag: '🇵🇹' },
  { name: 'Buenos Aires', tz: 'America/Argentina/Buenos_Aires', flag: '🇦🇷' },
  { name: 'Los Angeles', tz: 'America/Los_Angeles', flag: '🇺🇸' },
  { name: 'Berlim', tz: 'Europe/Berlin', flag: '🇩🇪' },
  { name: 'Mumbai', tz: 'Asia/Kolkata', flag: '🇮🇳' },
  { name: 'Pequim', tz: 'Asia/Shanghai', flag: '🇨🇳' },
  { name: 'Seul', tz: 'Asia/Seoul', flag: '🇰🇷' },
  { name: 'Cidade do Mexico', tz: 'America/Mexico_City', flag: '🇲🇽' },
]

export default function RelogioMundial() {
  const [selected, setSelected] = useState<string[]>(['America/Sao_Paulo', 'America/New_York', 'Europe/London', 'Asia/Tokyo'])
  const [now, setNow] = useState(new Date())
  const [format24, setFormat24] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const toggleCity = (tz: string) => {
    setSelected(prev => prev.includes(tz) ? prev.filter(t => t !== tz) : [...prev, tz])
  }

  const getTime = (tz: string) => {
    return now.toLocaleTimeString('pt-BR', { timeZone: tz, hour12: !format24, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  const getDate = (tz: string) => {
    return now.toLocaleDateString('pt-BR', { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' })
  }

  const getOffset = (tz: string) => {
    const formatter = new Intl.DateTimeFormat('en', { timeZone: tz, timeZoneName: 'shortOffset' })
    const parts = formatter.formatToParts(now)
    return parts.find(p => p.type === 'timeZoneName')?.value || ''
  }

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'Relogio Mundial Online', url: 'https://timer.itbooster.com.br/relogio-mundial',
    applicationCategory: 'UtilityApplication', operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Relogio Mundial' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Relogio Mundial Online</h1>
        <p className="text-center text-gray-500 mb-6">Veja a hora em qualquer cidade do mundo em tempo real.</p>

        <div className="flex justify-center mb-6">
          <button onClick={() => setFormat24(!format24)} className="px-4 py-2 bg-gray-200 rounded-full text-sm hover:bg-gray-300 transition-colors">
            Formato: {format24 ? '24h' : '12h'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {selected.map(tz => {
            const city = CITIES.find(c => c.tz === tz)
            if (!city) return null
            return (
              <div key={tz} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 relative">
                <button onClick={() => toggleCity(tz)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-sm">✕</button>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{city.flag}</span>
                  <span className="font-semibold text-gray-800">{city.name}</span>
                  <span className="text-xs text-gray-400">{getOffset(tz)}</span>
                </div>
                <div className="font-mono text-3xl font-bold text-primary-600">{getTime(tz)}</div>
                <div className="text-sm text-gray-500 mt-1">{getDate(tz)}</div>
              </div>
            )
          })}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-3">Adicionar cidade</h3>
          <div className="flex flex-wrap gap-2">
            {CITIES.filter(c => !selected.includes(c.tz)).map(city => (
              <button key={city.tz} onClick={() => toggleCity(city.tz)} className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 hover:bg-primary-100 hover:text-primary-700 transition-colors">
                {city.flag} {city.name}
              </button>
            ))}
          </div>
        </div>

        <MultiAd slot="7043148278" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Relogio mundial: compare fusos horarios</h2>
          <p>O relogio mundial do TimerFacil mostra a hora em tempo real em diversas cidades. Adicione e remova cidades conforme sua necessidade. Util para quem trabalha com equipes internacionais, viajantes ou curiosos.</p>
          <p>Suportamos as principais cidades do mundo com seus respectivos fusos horarios, incluindo horario de verao quando aplicavel. Alterne entre formato 12h e 24h com um clique.</p>
          <h3 className="text-lg font-semibold">Veja tambem</h3>
          <ul>
            <li><a href="/alarme" className="text-primary-600">Alarme Online</a> - programe um alerta sonoro</li>
            <li><a href="/calculadora-horas" className="text-primary-600">Calculadora de Horas</a> - calcule diferenca de horas</li>
          </ul>
        </section>
      </div>
    </>
  )
}
