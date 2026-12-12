'use client'

import { useState, useRef, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export default function Cronometro() {
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState<number[]>([])
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef(0)

  const start = useCallback(() => {
    if (running) return
    setRunning(true)
    startTimeRef.current = Date.now() - time
    intervalRef.current = setInterval(() => {
      setTime(Date.now() - startTimeRef.current)
    }, 10)
  }, [running, time])

  const stop = useCallback(() => {
    if (!running) return
    setRunning(false)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }, [running])

  const reset = useCallback(() => {
    stop()
    setTime(0)
    setLaps([])
  }, [stop])

  const lap = useCallback(() => {
    if (running) setLaps(prev => [time, ...prev])
  }, [running, time])

  const fmt = (ms: number) => {
    const mins = Math.floor(ms / 60000)
    const secs = Math.floor((ms % 60000) / 1000)
    const centis = Math.floor((ms % 1000) / 10)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}`
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Cronometro Online Gratis',
    url: 'https://timer.itbooster.com.br/cronometro',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Cronometro Online' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Cronometro Online Gratis</h1>
        <p className="text-center text-gray-500 mb-8">Preciso com milissegundos. Start, stop, voltas e reset.</p>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="font-mono text-6xl md:text-8xl font-bold text-gray-900 mb-8 tracking-wider">
            {fmt(time)}
          </div>

          <div className="flex justify-center gap-3 mb-6">
            {!running ? (
              <button onClick={start} className="px-8 py-3 bg-primary-500 text-white rounded-full font-semibold hover:bg-primary-600 transition-colors text-lg">
                {time > 0 ? 'Continuar' : 'Iniciar'}
              </button>
            ) : (
              <button onClick={stop} className="px-8 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition-colors text-lg">
                Parar
              </button>
            )}
            <button onClick={lap} disabled={!running} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-semibold hover:bg-gray-300 transition-colors disabled:opacity-40">
              Volta
            </button>
            <button onClick={reset} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-semibold hover:bg-gray-300 transition-colors">
              Reset
            </button>
          </div>

          {laps.length > 0 && (
            <div className="mt-6 text-left">
              <h3 className="font-semibold text-gray-700 mb-2">Voltas</h3>
              <div className="max-h-48 overflow-y-auto space-y-1">
                {laps.map((l, i) => (
                  <div key={i} className="flex justify-between bg-gray-50 rounded px-3 py-2 text-sm">
                    <span className="text-gray-500">Volta {laps.length - i}</span>
                    <span className="font-mono font-medium">{fmt(l)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <MultiAd slot="7043148278" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como usar o cronometro online</h2>
          <p>Nosso cronometro online e uma ferramenta simples e precisa que funciona diretamente no seu navegador. Com resolucao de centesimos de segundo, e ideal para treinos esportivos, cozinha, estudos e qualquer atividade que exija controle de tempo.</p>
          <p>Clique em &quot;Iniciar&quot; para comecar a contagem, &quot;Volta&quot; para registrar marcacoes parciais e &quot;Reset&quot; para zerar. O cronometro continua funcionando mesmo se voce trocar de aba no navegador.</p>
          <p>Diferente de aplicativos que precisam de instalacao, o TimerFacil funciona em qualquer dispositivo com navegador web - celular, tablet ou computador. Sem cadastro, sem downloads.</p>
          <h3 className="text-lg font-semibold">Veja tambem</h3>
          <ul>
            <li><a href="/pomodoro" className="text-primary-600">Timer Pomodoro</a> - para sessoes de estudo e trabalho focado</li>
            <li><a href="/calculadora-horas" className="text-primary-600">Calculadora de Horas</a> - some suas horas trabalhadas</li>
            <li><a href="/contagem-regressiva" className="text-primary-600">Contagem Regressiva</a> - conte ate uma data especifica</li>
          </ul>
        </section>
      </div>
    </>
  )
}
