import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata = {
  title: 'Como Calcular Horas Trabalhadas: Guia Pratico para Freelancers - Timer Facil',
  description: 'Aprenda a calcular horas trabalhadas corretamente. Horas extras, banco de horas, conversao decimal e dicas para freelancers e CLT.',
  alternates: { canonical: 'https://timer.itbooster.com.br/blog/como-calcular-horas-trabalhadas' },
}

export default function Article() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Como Calcular Horas Trabalhadas: Guia Pratico para Freelancers', datePublished: '2026-11-28', author: { '@type': 'Organization', name: 'Timer Facil' }, publisher: { '@type': 'Organization', name: 'Timer Facil' } }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Calcular Horas Trabalhadas' }]} />
        <h1 className="text-3xl font-bold mb-4">Como Calcular Horas Trabalhadas: Guia Pratico para Freelancers</h1>
        <time className="text-sm text-gray-400">28/11/2026</time>
        <div className="prose prose-gray max-w-none mt-6">
          <p>Calcular horas trabalhadas parece simples, mas na pratica muita gente erra. Seja voce um freelancer que cobra por hora, um funcionario CLT conferindo o contracheque, ou um empreendedor controlando o tempo da equipe, saber fazer esse calculo corretamente faz diferenca direta no seu bolso.</p>
          <p>Neste guia completo, voce vai aprender todas as formas de calcular horas trabalhadas, desde o basico ate situacoes mais complexas como horas extras, adicional noturno e banco de horas.</p>

          <h2>Calculo basico: entrada, saida e almoco</h2>
          <p>A formula mais simples e: <strong>Horas trabalhadas = Hora de saida - Hora de entrada - Tempo de almoco</strong>.</p>
          <p>Exemplo: se voce entrou as 08:00, saiu as 17:30 e almocou 1 hora, o calculo e: 17:30 - 08:00 = 9:30. Descontando 1 hora de almoco: 9:30 - 1:00 = 8 horas e 30 minutos trabalhados.</p>
          <p>Parece obvio, mas muitas pessoas se confundem quando os horarios nao sao &quot;redondos&quot;. E se voce entrou as 08:17 e saiu as 17:43? A matematica de horas e minutos nao e decimal, e ai mora o erro.</p>

          <h2>Conversao para horas decimais</h2>
          <p>Empresas e planilhas de pagamento geralmente usam horas decimais. Para converter, divida os minutos por 60:</p>
          <ul>
            <li>8h30min = 8 + (30/60) = 8,50 horas decimais</li>
            <li>7h45min = 7 + (45/60) = 7,75 horas decimais</li>
            <li>6h15min = 6 + (15/60) = 6,25 horas decimais</li>
            <li>5h10min = 5 + (10/60) = 5,17 horas decimais</li>
          </ul>
          <p>Essa conversao e essencial para calcular corretamente o valor a receber quando se cobra por hora. Se voce trabalhou 7h45 e cobra R$100/hora, o valor e 7,75 x R$100 = R$775,00 (e nao R$745,00, como seria se voce multiplicasse 7,45 x 100).</p>

          <h2>Horas extras na CLT</h2>
          <p>Para trabalhadores CLT, a jornada padrao e de 8 horas diarias e 44 horas semanais. Horas alem disso sao extras e devem ser pagas com adicional:</p>
          <ul>
            <li><strong>Dias uteis:</strong> adicional de 50% sobre o valor da hora normal.</li>
            <li><strong>Domingos e feriados:</strong> adicional de 100% (hora em dobro).</li>
            <li><strong>Horario noturno (22h as 5h):</strong> adicional de 20% sobre a hora normal, e a hora noturna vale 52 minutos e 30 segundos (nao 60 minutos).</li>
          </ul>
          <p>Exemplo: se seu salario e R$3.000/mês e voce trabalha 220 horas mensais, sua hora normal vale R$13,64. Uma hora extra em dia util vale R$13,64 x 1,5 = R$20,45.</p>

          <h2>Banco de horas: como funciona</h2>
          <p>O banco de horas e um sistema em que as horas extras nao sao pagas em dinheiro, mas compensadas com folgas. Se voce trabalhou 2 horas a mais na segunda-feira, pode sair 2 horas mais cedo na sexta.</p>
          <p>Pontos importantes sobre o banco de horas:</p>
          <ul>
            <li>Deve haver acordo individual escrito ou convencao coletiva.</li>
            <li>As horas devem ser compensadas em ate 6 meses (acordo individual) ou 1 ano (convencao coletiva).</li>
            <li>Se nao forem compensadas no prazo, devem ser pagas como horas extras com adicional.</li>
            <li>O funcionario tem direito a acompanhar o saldo do banco de horas.</li>
          </ul>

          <h2>Dicas para freelancers</h2>
          <p>Se voce trabalha por conta propria, controlar as horas e ainda mais importante:</p>
          <ul>
            <li><strong>Registre tudo:</strong> anote o horario de inicio e fim de cada sessao de trabalho para cada cliente.</li>
            <li><strong>Cobre por horas reais:</strong> inclua tempo de reuniao, comunicacao e revisoes. So nao cobre o tempo em que voce estava aprendendo algo que nao dominava.</li>
            <li><strong>Use ferramentas automaticas:</strong> nossa <a href="/calculadora-horas">calculadora de horas online</a> faz todos os calculos automaticamente, incluindo conversao decimal.</li>
            <li><strong>Defina seu valor/hora:</strong> considere custos fixos, impostos (ISS, INSS, IR), ferias e 13o que voce mesmo precisa bancar.</li>
            <li><strong>Fature semanalmente:</strong> relatorios semanais de horas reduzem disputas e mantem o fluxo de caixa saudavel.</li>
          </ul>

          <h2>Calculadora automatica</h2>
          <p>Fazer esses calculos manualmente toda semana e tedioso e propenso a erros. Use nossa <a href="/calculadora-horas">calculadora de horas trabalhadas</a> para automatizar o processo. Basta inserir os horarios de entrada, saida e almoco, e a ferramenta calcula o total em horas:minutos e horas decimais instantaneamente. Funciona no celular e no computador, sem necessidade de instalar nada.</p>
        </div>
        <MultiAd slot="1982393284" />
      
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://saude.itbooster.com.br" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              SaudeFacil <span className="text-gray-400">- Calculadoras de saude</span>
            </a>
            <a href="https://data.itbooster.com.br" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              DataFacil <span className="text-gray-400">- Calculadoras de datas</span>
            </a>
            <a href="https://nota.itbooster.com.br" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              NotaFacil <span className="text-gray-400">- Calculadoras academicas</span>
            </a>
          </div>
        </div>
      </article>
    </>
  )
}
