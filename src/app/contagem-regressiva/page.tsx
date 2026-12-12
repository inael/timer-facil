'use client'

import { useState, useEffect } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export default function ContagemRegressiva() {
  const [targetDate, setTargetDate] = useState('')
  const [targetTime, setTargetTime] = useState('00:00')
  const [eventName, setEventName] = useState('')
  const [diff, setDiff] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null)
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    if (!targetDate) return
    const interval = setInterval(() => {
      const target = new Date(`${targetDate}T${targetTime}:00`).getTime()
      const now = Date.now()
      const remaining = target - now
      if (remaining <= 0) {
        setExpired(true)
        setDiff({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setExpired(false)
      setDiff({
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000),
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [targetDate, targetTime])

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'Contagem Regressiva Online Gratis', url: 'https://timer.itbooster.com.br/contagem-regressiva',
    applicationCategory: 'UtilityApplication', operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  }

  const Block = ({ value, label }: { value: number; label: string }) => (
    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 text-center min-w-[80px]">
      <div className="font-mono text-4xl md:text-6xl font-bold text-primary-600">{value.toString().padStart(2, '0')}</div>
      <div className="text-xs md:text-sm text-gray-500 mt-1 uppercase tracking-wider">{label}</div>
    </div>
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Contagem Regressiva' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Contagem Regressiva Online</h1>
        <p className="text-center text-gray-500 mb-8">Conte os dias, horas e minutos ate uma data especial.</p>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome do evento (opcional)</label>
              <input type="text" value={eventName} onChange={e => setEventName(e.target.value)} placeholder="Ex: Ano Novo, Ferias..." className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Data alvo</label>
              <input type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hora (opcional)</label>
              <input type="time" value={targetTime} onChange={e => setTargetTime(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
          </div>
        </div>

        {diff && (
          <div className="text-center mb-8">
            {eventName && <h2 className="text-xl font-semibold text-gray-700 mb-4">{eventName}</h2>}
            {expired ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8">
                <p className="text-2xl font-bold text-green-600">🎉 O momento chegou!</p>
              </div>
            ) : (
              <div className="flex justify-center gap-3 md:gap-5">
                <Block value={diff.days} label="Dias" />
                <Block value={diff.hours} label="Horas" />
                <Block value={diff.minutes} label="Minutos" />
                <Block value={diff.seconds} label="Segundos" />
              </div>
            )}
          </div>
        )}

        <MultiAd slot="1982393284" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como usar a contagem regressiva</h2>
          <p>Escolha uma data e hora alvo e veja a contagem em tempo real. Ideal para contar os dias ate ferias, aniversarios, formaturas, Ano Novo ou qualquer evento importante.</p>
          <p>O contador atualiza automaticamente a cada segundo e funciona diretamente no navegador. Voce pode dar um nome ao evento para personalizar a experiencia.</p>
          <p>Quando a data chegar, uma mensagem de celebracao aparecera automaticamente. Nenhum dado e salvo em servidores - tudo funciona no seu dispositivo.</p>
          <h3 className="text-lg font-semibold">Veja tambem</h3>
          <ul>
            <li><a href="/cronometro" className="text-primary-600">Cronometro Online</a> - conte o tempo para frente</li>
            <li><a href="/alarme" className="text-primary-600">Alarme Online</a> - receba alerta sonoro no horario desejado</li>
          </ul>
        </section>
      </div>
    </>
  )
}
