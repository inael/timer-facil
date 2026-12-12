import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata = {
  title: 'Blog - Timer Facil | Dicas de Produtividade e Gestao de Tempo',
  description: 'Artigos sobre produtividade, tecnica Pomodoro, gestao de tempo, trabalho remoto e ferramentas online gratuitas para otimizar seu dia.',
  alternates: { canonical: 'https://timer.itbooster.com.br/blog' },
}

const articles = [
  { slug: 'tecnica-pomodoro-guia-completo', title: 'Tecnica Pomodoro: Guia Completo para Iniciantes', excerpt: 'Aprenda a usar a tecnica Pomodoro para aumentar sua produtividade e manter o foco durante o trabalho e os estudos.', date: '2026-12-01' },
  { slug: 'como-calcular-horas-trabalhadas', title: 'Como Calcular Horas Trabalhadas: Guia Pratico para Freelancers', excerpt: 'Aprenda a calcular suas horas de trabalho corretamente, incluindo horas extras, banco de horas e conversao decimal.', date: '2026-11-28' },
  { slug: 'fusos-horarios-trabalho-remoto', title: 'Fusos Horarios e Trabalho Remoto: Como Gerenciar Equipes Globais', excerpt: 'Dicas praticas para coordenar reunioes e projetos com equipes distribuidas em diferentes fusos horarios.', date: '2026-11-25' },
  { slug: 'contagem-regressiva-eventos', title: 'Contagem Regressiva para Eventos: Como Criar Expectativa e Engajamento', excerpt: 'Use contagens regressivas para criar urgencia, engajar audiencia e organizar eventos de forma mais eficiente.', date: '2026-11-22' },
  { slug: 'gestao-de-tempo-ferramentas-online', title: '10 Ferramentas Online Gratuitas para Gestao de Tempo em 2027', excerpt: 'Descubra as melhores ferramentas online e gratuitas para organizar seu tempo, aumentar a produtividade e reduzir o estresse.', date: '2026-11-19' },
]

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog' }]} />
      <h1 className="text-3xl font-bold mb-2">Blog Timer Facil</h1>
      <p className="text-gray-500 mb-8">Dicas de produtividade, gestao de tempo e ferramentas online gratuitas.</p>

      <div className="space-y-6">
        {articles.map(a => (
          <article key={a.slug} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <time className="text-sm text-gray-400">{new Date(a.date).toLocaleDateString('pt-BR')}</time>
            <h2 className="text-xl font-bold mt-1 mb-2">
              <Link href={`/blog/${a.slug}`} className="text-gray-900 hover:text-primary-600 transition-colors">{a.title}</Link>
            </h2>
            <p className="text-gray-600 mb-3">{a.excerpt}</p>
            <Link href={`/blog/${a.slug}`} className="text-primary-600 font-medium text-sm hover:underline">Ler mais →</Link>
          </article>
        ))}
      </div>

      <MultiAd slot="1982393284" />
    </div>
  )
}
