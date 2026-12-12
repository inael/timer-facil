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

      <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            Ferramentas de Tempo <span className="text-primary-200">Online e Gratis</span>
          </h1>
          <p className="text-lg text-primary-100">
            Cronometro, timer Pomodoro, contagem regressiva e muito mais. Sem cadastro, sem instalacao.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Escolha sua ferramenta</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(tool => (
            <Link key={tool.href} href={tool.href} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all group">
              <span className="text-3xl mb-3 block">{tool.icon}</span>
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">{tool.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{tool.desc}</p>
              <span className="text-primary-600 text-sm mt-3 inline-block font-medium">Usar agora &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd slot="1982393284" />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Sobre o TimerFacil</h2>
        <p className="text-gray-600 mb-3">O TimerFacil e uma colecao de ferramentas de tempo online projetadas para serem simples, rapidas e gratuitas. Todas as ferramentas funcionam diretamente no seu navegador, sem necessidade de instalar nada ou criar conta.</p>
        <p className="text-gray-600 mb-3">Seja voce um estudante usando a tecnica Pomodoro, um profissional calculando horas trabalhadas, ou alguem contando os dias para um evento especial, temos a ferramenta certa para voce.</p>
        <p className="text-gray-600">Nenhum dado pessoal e coletado ou enviado para servidores. Todo o processamento acontece localmente no seu dispositivo, garantindo total privacidade e velocidade.</p>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6">Perguntas Frequentes</h2>
        {faqItems.map((f, i) => (
          <details key={i} className="mb-3 bg-white rounded-lg border border-gray-200 overflow-hidden">
            <summary className="p-4 cursor-pointer font-medium text-gray-800 hover:bg-gray-50">{f.q}</summary>
            <p className="px-4 pb-4 text-gray-600 text-sm">{f.a}</p>
          </details>
        ))}
      </section>
    </>
  )
}
