import { siteConfig } from '../config/site'

const steps = [
  {
    number: '01',
    icon: '🍕',
    title: 'Escolha seu sabor',
    desc: 'Explore as categorias Tradicionale, Speciale e Maestria. Tem doce também!',
  },
  {
    number: '02',
    icon: '📱',
    title: 'Monte seu pedido',
    desc: 'Acesse nosso cardápio online na Beefood, escolha tamanho e sabores.',
  },
  {
    number: '03',
    icon: '🛵',
    title: 'Retire ou receba',
    desc: 'Confira as opções de retirada ou entrega disponíveis no momento do pedido.',
  },
]

export default function HowToOrder() {
  return (
    <section className="py-20 md:py-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-terracota font-semibold text-sm uppercase tracking-widest mb-3">
            Como pedir
          </p>
          <h2 className="section-title text-dark mb-4">
            Simples assim,{' '}
            <span className="text-terracota italic">em 3 passos</span>
          </h2>
          <p className="text-dark/60 text-lg max-w-xl mx-auto">
            Pedir sua pizza em cone é fácil, rápido e direto pelo cardápio online.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-px border-t-2 border-dashed border-terracota/30 z-0" />
              )}

              <div className="relative z-10">
                {/* Number + icon */}
                <div className="relative inline-block mb-6">
                  <div className="w-24 h-24 rounded-full bg-terracota/10 border-2 border-terracota/20 flex items-center justify-center text-4xl group-hover:bg-terracota/20 transition-colors mx-auto">
                    {step.icon}
                  </div>
                  <span className="absolute -top-1 -right-1 bg-terracota text-white font-mono font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display font-bold text-dark text-xl mb-3">{step.title}</h3>
                <p className="text-dark/60 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <a
            href={siteConfig.beefooodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-lg px-12 py-5 shadow-xl shadow-terracota/30"
          >
            <span>🛒</span>
            Fazer pedido agora
          </a>
          <p className="text-dark/40 text-sm mt-4">
            Você será redirecionado para nosso cardápio online na Beefood
          </p>
        </div>
      </div>
    </section>
  )
}
