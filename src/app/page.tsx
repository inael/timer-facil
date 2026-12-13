import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { name: 'Cronometro Online', desc: 'Cronometro preciso com milissegundos, voltas (laps) e controle total.', href: '/cronometro', icon: '⏱' },
  { name: 'Timer Pomodoro', desc: 'Tecnica Pomodoro com ciclos de foco e pausa. Aumente sua produtividade.', href: '/pomodoro', icon: '🍅' },
  { name: 'Contagem Regressiva', desc: 'Conte os dias, horas e minutos ate uma data especial ou prazo.', href: '/contagem-regressiva', icon: '⏳' },
  { name: 'Relogio Mundial', desc: 'Veja a hora atual em qualquer cidade do mundo. Compare fusos horarios.', href: '/relogio-mundial', icon: '🌍' },
  { name: 'Alarme Online', desc: 'Defina alarmes sonoros para nao perder compromissos importantes.', href: '/alarme', icon: '🔔' },
  { name: 'Calculadora de Horas', desc: 'Some horas trabalhadas, calcule banco de horas e controle ponto.', href: '/calculadora-horas', icon: '🧮' },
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

      <section className="relative bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-20 md:py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-transparent to-transparent" />
        <div className="relative max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-indigo-100 rounded-full px-4 py-1.5 text-sm text-indigo-600 font-medium mb-6">
            <span>⏱</span> 100% gratuito, sem cadastro
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight">
            Ferramentas de Tempo{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Online e Gratis</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Cronometro, timer Pomodoro, contagem regressiva e muito mais. Sem cadastro, sem instalacao.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-3">Escolha sua ferramenta</h2>
        <p className="text-center text-gray-500 mb-10 max-w-lg mx-auto">Tudo roda direto no navegador. Rapido, privado e sem complicacao.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(tool => (
            <Link key={tool.href} href={tool.href} className="bg-white rounded-2xl p-7 shadow-lg shadow-gray-100/50 border border-gray-100 hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1 transition-all duration-200 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center text-2xl mb-4">{tool.icon}</div>
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">{tool.name}</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">{tool.desc}</p>
              <span className="text-indigo-600 text-sm mt-4 inline-flex items-center gap-1 font-medium group-hover:gap-2 transition-all">Usar agora <span>&rarr;</span></span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd slot="1982393284" />

      <section className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Sobre o TimerFacil</h2>
        <div className="space-y-4 text-gray-500 leading-relaxed">
          <p>O TimerFacil e uma colecao de ferramentas de tempo online projetadas para serem simples, rapidas e gratuitas. Todas as ferramentas funcionam diretamente no seu navegador, sem necessidade de instalar nada ou criar conta.</p>
          <p>Seja voce um estudante usando a tecnica Pomodoro, um profissional calculando horas trabalhadas, ou alguem contando os dias para um evento especial, temos a ferramenta certa para voce.</p>
          <p>Nenhum dado pessoal e coletado ou enviado para servidores. Todo o processamento acontece localmente no seu dispositivo, garantindo total privacidade e velocidade.</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Perguntas Frequentes</h2>
        <div className="space-y-3">
          {faqItems.map((f, i) => (
            <details key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
              <summary className="p-5 cursor-pointer font-medium text-gray-800 hover:text-indigo-600 transition-colors">{f.q}</summary>
              <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
