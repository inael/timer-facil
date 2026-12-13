import Link from 'next/link'

const networkSites = [
  { name: 'SenhaSegura', url: 'https://senha.itbooster.com.br' },
  { name: 'AudioFacil', url: 'https://audio.itbooster.com.br' },
  { name: 'CalculaFacil', url: 'https://calcula.itbooster.com.br' },
  { name: 'ConverteFacil', url: 'https://converte.itbooster.com.br' },
  { name: 'CoresFacil', url: 'https://cores.itbooster.com.br' },
  { name: 'CurriculoFacil', url: 'https://curriculo.itbooster.com.br' },
  { name: 'DataFacil', url: 'https://data.itbooster.com.br' },
  { name: 'DescontoFacil', url: 'https://desconto.itbooster.com.br' },
  { name: 'GeradorFacil', url: 'https://gerador.itbooster.com.br' },
  { name: 'ImagemFacil', url: 'https://imagem.itbooster.com.br' },
  { name: 'JogosFacil', url: 'https://jogos.itbooster.com.br' },
  { name: 'LegendaFacil', url: 'https://legenda.itbooster.com.br' },
  { name: 'MapaFacil', url: 'https://mapa.itbooster.com.br' },
  { name: 'NotaFacil', url: 'https://nota.itbooster.com.br' },
  { name: 'PDFRapido', url: 'https://pdf.itbooster.com.br' },
  { name: 'QRFacil', url: 'https://qr.itbooster.com.br' },
  { name: 'SaudeFacil', url: 'https://saude.itbooster.com.br' },
  { name: 'SorteioFacil', url: 'https://sorteio.itbooster.com.br' },
  { name: 'TextoFacil', url: 'https://texto.itbooster.com.br' },
  { name: 'ValidaFacil', url: 'https://valida.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" />
                  <path strokeLinecap="round" d="M12 6v6l4 2" />
                </svg>
              </div>
              <span className="text-gray-900 font-bold text-lg">TimerFacil</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Ferramentas de tempo online gratuitas. Cronometro, Pomodoro, contagem regressiva e muito mais.</p>
          </div>

          {/* Ferramentas */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Ferramentas</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/cronometro" className="text-gray-500 hover:text-orange-600 transition-colors">Cronometro Online</Link></li>
              <li><Link href="/pomodoro" className="text-gray-500 hover:text-orange-600 transition-colors">Timer Pomodoro</Link></li>
              <li><Link href="/contagem-regressiva" className="text-gray-500 hover:text-orange-600 transition-colors">Contagem Regressiva</Link></li>
              <li><Link href="/relogio-mundial" className="text-gray-500 hover:text-orange-600 transition-colors">Relogio Mundial</Link></li>
              <li><Link href="/alarme" className="text-gray-500 hover:text-orange-600 transition-colors">Alarme Online</Link></li>
              <li><Link href="/calculadora-horas" className="text-gray-500 hover:text-orange-600 transition-colors">Calculadora de Horas</Link></li>
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Institucional</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-orange-600 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-gray-500 hover:text-orange-600 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-gray-500 hover:text-orange-600 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-gray-500 hover:text-orange-600 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          {/* Mais Ferramentas */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Mais Ferramentas</h4>
            <div className="flex flex-wrap gap-2">
              {networkSites.map(site => (
                <a key={site.url} href={site.url} target="_blank" rel="noopener" className="bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs hover:bg-orange-50 hover:text-orange-600 transition-colors">
                  {site.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} TimerFacil. Todos os direitos reservados.</p>
          <p>Feito com carinho pela <a href="https://itbooster.com.br" target="_blank" rel="noopener" className="text-gray-500 hover:text-orange-600 transition-colors font-medium">IT Booster</a></p>
        </div>
      </div>
    </footer>
  )
}
