import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Termos de Uso - Timer Facil',
  description: 'Termos de uso do TimerFacil. Condicoes para utilizacao das ferramentas online gratuitas.',
  alternates: { canonical: 'https://timer.itbooster.com.br/termos' },
}

export default function Termos() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Termos de Uso' }]} />
      <h1 className="text-3xl font-bold mb-6">Termos de Uso</h1>
      <div className="prose prose-gray max-w-none">
        <p><strong>Ultima atualizacao:</strong> 01/12/2026</p>

        <p>Ao acessar e utilizar o Timer Facil (&quot;plataforma&quot;), voce concorda com os seguintes termos e condicoes. Se nao concordar, por favor nao utilize nossos servicos.</p>

        <h2>1. Descricao do servico</h2>
        <p>O Timer Facil oferece ferramentas de tempo online e gratuitas, incluindo cronometro, timer Pomodoro, contagem regressiva, relogio mundial, alarme e calculadora de horas. Todas as ferramentas funcionam no navegador web e nao requerem instalacao ou cadastro.</p>

        <h2>2. Uso permitido</h2>
        <p>Voce pode utilizar nossas ferramentas para fins pessoais e comerciais, sem restricoes. Nao e permitido:</p>
        <ul>
          <li>Copiar, reproduzir ou distribuir o codigo-fonte do site.</li>
          <li>Usar robos, scrapers ou ferramentas automatizadas para acessar o site de forma abusiva.</li>
          <li>Tentar comprometer a seguranca ou disponibilidade da plataforma.</li>
          <li>Usar o site para atividades ilegais.</li>
        </ul>

        <h2>3. Propriedade intelectual</h2>
        <p>Todo o conteudo do TimerFacil (textos, design, codigo, logo) e protegido por direitos autorais. O uso das ferramentas e permitido, mas a reproducao do conteudo depende de autorizacao previa.</p>

        <h2>4. Isencao de responsabilidade</h2>
        <p>As ferramentas sao fornecidas &quot;como estao&quot;, sem garantias de qualquer tipo. Nao nos responsabilizamos por:</p>
        <ul>
          <li>Imprecisoes nos cronometros ou timers (embora nos esforcemos pela maxima precisao).</li>
          <li>Perdas decorrentes do uso das ferramentas (como alarmes que nao tocaram por problemas no navegador).</li>
          <li>Interrupcoes no servico por manutencao ou falhas tecnicas.</li>
          <li>Conteudo de sites de terceiros acessados atraves de links.</li>
        </ul>

        <h2>5. Anuncios</h2>
        <p>O TimerFacil exibe anuncios de redes parceiras (Google AdSense e outras) para financiar a operacao da plataforma. Nao somos responsaveis pelo conteudo dos anuncios exibidos.</p>

        <h2>6. Disponibilidade</h2>
        <p>Nos esforcaremos para manter a plataforma disponivel 24/7, mas nao garantimos disponibilidade ininterrupta. Manutencoes e atualizacoes podem causar interrupcoes temporarias.</p>

        <h2>7. Alteracoes nos termos</h2>
        <p>Reservamos o direito de alterar estes termos a qualquer momento. Alteracoes entram em vigor imediatamente apos publicacao nesta pagina. O uso continuado da plataforma apos alteracoes constitui aceitacao dos novos termos.</p>

        <h2>8. Legislacao aplicavel</h2>
        <p>Estes termos sao regidos pela legislacao brasileira. Qualquer disputa sera resolvida no foro da comarca de Sao Paulo, SP.</p>

        <h2>9. Contato</h2>
        <p>Duvidas sobre estes termos: <strong>contato@timer.itbooster.com.br</strong>.</p>
      </div>
    </div>
  )
}
