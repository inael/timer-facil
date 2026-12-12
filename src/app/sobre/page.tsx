import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Sobre - Timer Facil | Ferramentas de Tempo Online Gratuitas',
  description: 'Conheca o TimerFacil: ferramentas de tempo online e gratuitas feitas no Brasil. Cronometro, Pomodoro, alarme, contagem regressiva e mais.',
  alternates: { canonical: 'https://timer.itbooster.com.br/sobre' },
}

export default function Sobre() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Sobre' }]} />
      <h1 className="text-3xl font-bold mb-6">Sobre o Timer Facil</h1>
      <div className="prose prose-gray max-w-none">
        <p>O <strong>Timer Facil</strong> e uma plataforma brasileira de ferramentas de tempo online e gratuitas. Nosso objetivo e simples: oferecer as melhores ferramentas de cronometragem, temporizacao e gestao de tempo, acessiveis a qualquer pessoa com um navegador web.</p>

        <h2>Nossa missao</h2>
        <p>Acreditamos que ferramentas essenciais do dia a dia devem ser gratuitas, sem cadastro e sem complicacao. Por isso, criamos o TimerFacil com foco em simplicidade e funcionalidade. Todas as nossas ferramentas funcionam diretamente no navegador, sem necessidade de instalar aplicativos ou criar contas.</p>

        <h2>Nossas ferramentas</h2>
        <ul>
          <li><a href="/cronometro"><strong>Cronometro Online</strong></a> - com precisao de centesimos de segundo e funcao de voltas.</li>
          <li><a href="/pomodoro"><strong>Timer Pomodoro</strong></a> - ciclos automaticos de foco e pausa para aumentar a produtividade.</li>
          <li><a href="/contagem-regressiva"><strong>Contagem Regressiva</strong></a> - conte os dias, horas e minutos ate qualquer data.</li>
          <li><a href="/relogio-mundial"><strong>Relogio Mundial</strong></a> - veja a hora em cidades ao redor do mundo.</li>
          <li><a href="/alarme"><strong>Alarme Online</strong></a> - defina alarmes sonoros no navegador.</li>
          <li><a href="/calculadora-horas"><strong>Calculadora de Horas</strong></a> - calcule horas trabalhadas com entrada, saida e almoco.</li>
        </ul>

        <h2>Privacidade</h2>
        <p>Nenhum dado pessoal e coletado. Todas as ferramentas processam informacoes localmente no seu dispositivo. Nao usamos cookies de rastreamento alem dos necessarios para exibicao de anuncios (Google AdSense). Leia nossa <a href="/privacidade">politica de privacidade completa</a>.</p>

        <h2>Contato</h2>
        <p>Sugestoes, duvidas ou reportar problemas: envie um email para <strong>contato@timer.itbooster.com.br</strong>.</p>

        <h2>Feito no Brasil</h2>
        <p>O TimerFacil e desenvolvido no Brasil com carinho. Fazemos parte de uma rede de ferramentas online gratuitas que inclui calculadoras, conversores, geradores e muito mais.</p>
      </div>
    </div>
  )
}
