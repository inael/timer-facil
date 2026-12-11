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
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">⏱ TimerFacil</h3>
            <p className="text-sm text-gray-400">Ferramentas de tempo online gratuitas. Cronometro, Pomodoro, contagem regressiva e muito mais.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Ferramentas</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="/cronometro" className="hover:text-white transition-colors">Cronometro Online</Link></li>
              <li><Link href="/pomodoro" className="hover:text-white transition-colors">Timer Pomodoro</Link></li>
              <li><Link href="/contagem-regressiva" className="hover:text-white transition-colors">Contagem Regressiva</Link></li>
              <li><Link href="/relogio-mundial" className="hover:text-white transition-colors">Relogio Mundial</Link></li>
              <li><Link href="/alarme" className="hover:text-white transition-colors">Alarme Online</Link></li>
              <li><Link href="/calculadora-horas" className="hover:text-white transition-colors">Calculadora de Horas</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Institucional</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="hover:text-white transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="hover:text-white transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6">
          <p className="text-sm text-gray-400 mb-3">Nossos Sites</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="https://calcula.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CalculaFacil</a>
            <a href="https://pdf.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">PDFRapido</a>
            <a href="https://saude.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SaudeFacil</a>
            <a href="https://qr.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">QRFacil</a>
            <a href="https://senha.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SenhaSegura</a>
            <a href="https://converte.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ConverteFacil</a>
            <a href="https://texto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">TextoFacil</a>
            <a href="https://data.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">DataFacil</a>
            <a href="https://valida.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ValidaFacil</a>
            <a href="https://cores.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CoresFacil</a>
            <a href="https://jogos.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">JogosFacil</a>
            <a href="https://desconto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">DescontoFacil</a>
            <a href="https://mapa.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">MapaFacil</a>
            <a href="https://audio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">AudioFacil</a>
            <a href="https://curriculo.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CurriculoFacil</a>
            <a href="https://sorteio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SorteioFacil</a>
            <a href="https://gerador.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">GeradorFacil</a>
            <a href="https://nota.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">NotaFacil</a>
            <a href="https://imagem.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ImagemFacil</a>
            <a href="https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">LegendaFacil</a>
          
          </div>
        </div>
        <div className="border-t border-gray-800 mt-6 pt-4 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} TimerFacil. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
