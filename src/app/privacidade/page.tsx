import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Politica de Privacidade - Timer Facil',
  description: 'Politica de privacidade do TimerFacil. Saiba como tratamos seus dados de acordo com a LGPD.',
  alternates: { canonical: 'https://timer.itbooster.com.br/privacidade' },
}

export default function Privacidade() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Politica de Privacidade' }]} />
      <h1 className="text-3xl font-bold mb-6">Politica de Privacidade</h1>
      <div className="prose prose-gray max-w-none">
        <p><strong>Ultima atualizacao:</strong> 01/12/2026</p>

        <p>O Timer Facil (&quot;nos&quot;, &quot;nosso&quot; ou &quot;plataforma&quot;) respeita sua privacidade e esta comprometido com a protecao dos seus dados pessoais, em conformidade com a Lei Geral de Protecao de Dados (LGPD - Lei 13.709/2018).</p>

        <h2>1. Dados que coletamos</h2>
        <p><strong>Nao coletamos dados pessoais.</strong> Todas as ferramentas do TimerFacil funcionam inteiramente no seu navegador. Nenhuma informacao que voce insere nas ferramentas (horarios, datas, nomes de eventos) e enviada para nossos servidores.</p>

        <h2>2. Cookies e tecnologias de rastreamento</h2>
        <p>Utilizamos cookies de terceiros exclusivamente para:</p>
        <ul>
          <li><strong>Google AdSense:</strong> exibicao de anuncios relevantes. O Google pode usar cookies para personalizar anuncios com base no seu historico de navegacao.</li>
          <li><strong>Google Analytics (opcional):</strong> estatisticas anonimas de uso do site para melhorar a experiencia.</li>
        </ul>
        <p>Voce pode desativar cookies nas configuracoes do seu navegador ou usar extensoes de bloqueio de anuncios.</p>

        <h2>3. Anuncios</h2>
        <p>Exibimos anuncios do Google AdSense para manter a plataforma gratuita. O Google AdSense pode coletar informacoes nao pessoais (como tipo de dispositivo e paginas visitadas) para exibir anuncios relevantes. Para mais informacoes, consulte a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">politica de privacidade do Google</a>.</p>

        <h2>4. Compartilhamento de dados</h2>
        <p>Nao vendemos, alugamos ou compartilhamos dados pessoais com terceiros, pois nao coletamos dados pessoais.</p>

        <h2>5. Seguranca</h2>
        <p>O site e servido via HTTPS, garantindo que a comunicacao entre seu navegador e nossos servidores e criptografada. Como nao armazenamos dados pessoais, o risco de vazamento e minimizado.</p>

        <h2>6. Seus direitos (LGPD)</h2>
        <p>Conforme a LGPD, voce tem direito a:</p>
        <ul>
          <li>Confirmacao da existencia de tratamento de dados.</li>
          <li>Acesso aos dados coletados.</li>
          <li>Correcao de dados incompletos ou desatualizados.</li>
          <li>Eliminacao de dados desnecessarios.</li>
          <li>Revogacao do consentimento.</li>
        </ul>
        <p>Como nao coletamos dados pessoais, esses direitos se aplicam principalmente aos cookies de terceiros (Google), que podem ser controlados nas configuracoes do seu navegador.</p>

        <h2>7. Menores de idade</h2>
        <p>Nossas ferramentas sao de uso geral e nao coletam dados de menores de idade. A responsabilidade pelo uso por menores e dos pais ou responsaveis legais.</p>

        <h2>8. Alteracoes nesta politica</h2>
        <p>Podemos atualizar esta politica periodicamente. Alteracoes significativas serao comunicadas nesta pagina com a data de atualizacao.</p>

        <h2>9. Contato</h2>
        <p>Para duvidas sobre privacidade, entre em contato: <strong>contato@timer.itbooster.com.br</strong>.</p>
      </div>
    </div>
  )
}
