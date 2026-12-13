import Link from 'next/link'

const networkSites = [
  { name: 'CalculaFacil', url: 'https://calcula.itbooster.com.br' },
  { name: 'PDFRapido', url: 'https://pdf.itbooster.com.br' },
  { name: 'SaudeFacil', url: 'https://saude.itbooster.com.br' },
  { name: 'QRFacil', url: 'https://qr.itbooster.com.br' },
  { name: 'SenhaSegura', url: 'https://senha.itbooster.com.br' },
  { name: 'ConverteFacil', url: 'https://converte.itbooster.com.br' },
  { name: 'TextoFacil', url: 'https://texto.itbooster.com.br' },
  { name: 'DataFacil', url: 'https://data.itbooster.com.br' },
  { name: 'ValidaFacil', url: 'https://valida.itbooster.com.br' },
  { name: 'CoresFacil', url: 'https://cores.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-gray-900 font-bold text-lg mb-3">⏱ TimerFacil</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Ferramentas de tempo online gratuitas. Cronometro, Pomodoro, contagem regressiva e muito mais.</p>
          </div>
          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Ferramentas</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/cronometro" className="text-gray-500 hover:text-indigo-600 transition-colors">Cronometro Online</Link></li>
              <li><Link href="/pomodoro" className="text-gray-500 hover:text-indigo-600 transition-colors">Timer Pomodoro</Link></li>
              <li><Link href="/contagem-regressiva" className="text-gray-500 hover:text-indigo-600 transition-colors">Contagem Regressiva</Link></li>
              <li><Link href="/relogio-mundial" className="text-gray-500 hover:text-indigo-600 transition-colors">Relogio Mundial</Link></li>
              <li><Link href="/alarme" className="text-gray-500 hover:text-indigo-600 transition-colors">Alarme Online</Link></li>
              <li><Link href="/calculadora-horas" className="text-gray-500 hover:text-indigo-600 transition-colors">Calculadora de Horas</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Institucional</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-indigo-600 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-gray-500 hover:text-indigo-600 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-gray-500 hover:text-indigo-600 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-gray-500 hover:text-indigo-600 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-10 pt-8">
          <p className="text-sm font-medium text-gray-700 mb-4">Nossos Sites</p>
          <div className="flex flex-wrap gap-x-3 gap-y-2">
            <a href="https://calcula.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">CalculaFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://pdf.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">PDFRapido</a>
            <span className="text-gray-200">·</span>
            <a href="https://saude.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">SaudeFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://qr.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">QRFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://senha.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">SenhaSegura</a>
            <span className="text-gray-200">·</span>
            <a href="https://converte.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">ConverteFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://texto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">TextoFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://data.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">DataFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://valida.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">ValidaFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://cores.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">CoresFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://jogos.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">JogosFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://desconto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">DescontoFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://mapa.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">MapaFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://audio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">AudioFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://curriculo.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">CurriculoFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://sorteio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">SorteioFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://gerador.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">GeradorFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://nota.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">NotaFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://imagem.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">ImagemFacil</a>
            <span className="text-gray-200">·</span>
            <a href="https://legenda.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">LegendaFacil</a>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} TimerFacil. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
