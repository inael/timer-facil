import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { name: 'Cronometro Online', desc: 'Cronometro preciso com milissegundos, voltas (laps) e controle total.', href: '/cronometro', color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50', iconColor: 'text-blue-600', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <circle cx="12" cy="13" r="9" /><path strokeLinecap="round" d="M12 9v4l2.5 1.5M12 4V2M10 2h4" />
    </svg>
  )},
  { name: 'Timer Pomodoro', desc: 'Tecnica Pomodoro com ciclos de foco e pausa. Aumente sua produtividade.', href: '/pomodoro', color: 'from-red-500 to-rose-600', bg: 'bg-red-50', iconColor: 'text-red-600', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M12 6v6l4 2" />
    </svg>
  )},
  { name: 'Contagem Regressiva', desc: 'Conte os dias, horas e minutos ate uma data especial ou prazo.', href: '/contagem-regressiva', color: 'from-amber-500 to-orange-600', bg: 'bg-amber-50', iconColor: 'text-amber-600', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M12 8v4l3 3M3 12a9 9 0 1118 0 9 9 0 01-18 0z" /><path strokeLinecap="round" d="M16.5 3.5l1 1M7.5 3.5l-1 1" />
    </svg>
  )},
  { name: 'Relogio Mundial', desc: 'Veja a hora atual em qualquer cidade do mundo. Compare fusos horarios.', href: '/relogio-mundial', color: 'from-emerald-500 to-teal-600', bg: 'bg-emerald-50', iconColor: 'text-emerald-600', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" />
    </svg>
  )},
  { name: 'Alarme Online', desc: 'Defina alarmes sonoros para nao perder compromissos importantes.', href: '/alarme', color: 'from-violet-500 to-purple-600', bg: 'bg-violet-50', iconColor: 'text-violet-600', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
  )},
  { name: 'Calculadora de Horas', desc: 'Some horas trabalhadas, calcule banco de horas e controle ponto.', href: '/calculadora-horas', color: 'from-cyan-500 to-blue-600', bg: 'bg-cyan-50', iconColor: 'text-cyan-600', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm2.25-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H12.75v-.008zm0 2.25h.008v.008H12.75v-.008zM6 3v.75M18 3v.75M6.75 21h10.5A2.25 2.25 0 0019.5 18.75V7.5a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 7.5v11.25A2.25 2.25 0 006.75 21z" />
    </svg>
  )},
]

const features = [
  { title: '100% Gratuito', desc: 'Todas as ferramentas sao gratuitas, sem limites de uso ou cadastro obrigatorio.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  )},
  { title: 'Privacidade Total', desc: 'Nenhum dado pessoal e coletado. Tudo funciona localmente no seu navegador.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )},
  { title: 'Funciona em Qualquer Dispositivo', desc: 'Responsivo e otimizado para celular, tablet e computador.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  )},
]

const faqItems = [
  { q: 'O cronometro funciona com a tela bloqueada?', a: 'Sim, o cronometro continua contando mesmo se voce trocar de aba. No entanto, se fechar o navegador, a contagem sera perdida. Recomendamos manter a aba aberta.' },
  { q: 'O que e a tecnica Pomodoro?', a: 'A tecnica Pomodoro divide o trabalho em blocos de 25 minutos (pomodoros) com pausas de 5 minutos. Apos 4 pomodoros, faz-se uma pausa longa de 15-30 minutos. Ajuda a manter o foco e evitar fadiga mental.' },
  { q: 'Posso usar o alarme como despertador?', a: 'Sim, mas o alarme so funciona enquanto a aba do navegador estiver aberta. Para despertadores noturnos, recomendamos o alarme nativo do celular.' },
  { q: 'As ferramentas funcionam no celular?', a: 'Sim, todas as ferramentas sao responsivas e funcionam em qualquer dispositivo com navegador moderno: celular, tablet ou computador.' },
  { q: 'Meus dados sao salvos?', a: 'Nao coletamos nenhum dado pessoal. Tudo funciona 100% no seu navegador, sem envio de informacoes para servidores externos.' },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const webAppJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TimerFacil',
  url: 'https://timer.itbooster.com.br',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  description: 'Cronometro online, timer Pomodoro, contagem regressiva, relogio mundial, alarme e calculadora de horas gratis.',
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 via-indigo-50/40 to-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/60 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-blue-100 rounded-full px-4 py-1.5 text-sm text-blue-600 font-medium mb-8 shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M12 6v6l4 2" />
            </svg>
            100% gratuito, sem cadastro
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Ferramentas de Tempo{' '}
            <span className="text-gradient">Online e Gratis</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
            Cronometro, timer Pomodoro, contagem regressiva e muito mais. Sem cadastro, sem instalacao.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/cronometro" className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:shadow-xl hover:shadow-blue-600/25 hover:-translate-y-0.5 transition-all">
              Iniciar Cronometro
            </Link>
            <Link href="/pomodoro" className="px-8 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-blue-300 hover:text-blue-600 transition-all">
              Timer Pomodoro
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(f => (
            <div key={f.title} className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                {f.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Escolha sua ferramenta</h2>
          <p className="text-gray-500 max-w-lg mx-auto">Tudo roda direto no navegador. Rapido, privado e sem complicacao.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(tool => (
            <Link key={tool.href} href={tool.href} className="bg-white rounded-2xl p-7 border border-gray-100 card-hover group shadow-sm">
              <div className={`w-12 h-12 rounded-xl ${tool.bg} flex items-center justify-center ${tool.iconColor} mb-4`}>
                {tool.icon}
              </div>
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{tool.name}</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">{tool.desc}</p>
              <span className="text-blue-600 text-sm mt-4 inline-flex items-center gap-1 font-medium group-hover:gap-2 transition-all">
                Usar agora <span>&rarr;</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd slot="1982393284" />

      {/* About */}
      <section className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Sobre o TimerFacil</h2>
        <div className="space-y-4 text-gray-500 leading-relaxed">
          <p>O TimerFacil e uma colecao de ferramentas de tempo online projetadas para serem simples, rapidas e gratuitas. Todas as ferramentas funcionam diretamente no seu navegador, sem necessidade de instalar nada ou criar conta.</p>
          <p>Seja voce um estudante usando a tecnica Pomodoro, um profissional calculando horas trabalhadas, ou alguem contando os dias para um evento especial, temos a ferramenta certa para voce.</p>
          <p>Nenhum dado pessoal e coletado ou enviado para servidores. Todo o processamento acontece localmente no seu dispositivo, garantindo total privacidade e velocidade.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Perguntas Frequentes</h2>
        <div className="space-y-3">
          {faqItems.map((f, i) => (
            <details key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
              <summary className="p-5 cursor-pointer font-medium text-gray-800 hover:text-blue-600 transition-colors">{f.q}</summary>
              <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
