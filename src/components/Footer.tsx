import Link from 'next/link'

const networkSites = [
  { name: 'CalculaFacil', url: 'https://calcula-facil-ckd.pages.dev' },
  { name: 'PDFRapido', url: 'https://pdf-rapido.pages.dev' },
  { name: 'SaudeFacil', url: 'https://saude-facil.pages.dev' },
  { name: 'QRFacil', url: 'https://qr-facil-4qf.pages.dev' },
  { name: 'SenhaSegura', url: 'https://senha-segura.pages.dev' },
  { name: 'ConverteFacil', url: 'https://converte-facil-cso.pages.dev' },
  { name: 'TextoFacil', url: 'https://texto-facil-9h3.pages.dev' },
  { name: 'DataFacil', url: 'https://data-facil.pages.dev' },
  { name: 'ValidaFacil', url: 'https://valida-facil.pages.dev' },
  { name: 'CoresFacil', url: 'https://cores-facil.pages.dev' },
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
            {networkSites.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">{s.name}</a>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-800 mt-6 pt-4 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} TimerFacil. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
