import { menuCategories, siteConfig } from '../config/site'

// Map category IDs to images
const categoryImages: Record<string, string> = {
  combos:       './images/img4.jpg',
  tradicionale: './images/img6.jpg',
  speciale:     './images/img6.jpg',
  maestria:     './images/img3.jpg',
  doces:        './images/img5.jpg',
  bebidas:      './images/img6.jpg',
}

export default function Menu() {
  return (
    <section id="cardapio" className="py-20 md:py-28 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-terracota font-semibold text-sm uppercase tracking-widest mb-3">
            Cardápio
          </p>
          <h2 className="section-title text-white mb-4">
            Escolha o seu{' '}
            <span className="text-terracota italic">cone</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Cada categoria é uma viagem de sabor. Do clássico ao autoral, tem cone pra todo mundo.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuCategories.map((cat) => (
            <article
              key={cat.id}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
                cat.highlight
                  ? 'ring-2 ring-terracota ring-offset-2 ring-offset-dark'
                  : ''
              }`}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={categoryImages[cat.id]}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />

                {cat.highlight && (
                  <span className="absolute top-3 right-3 bg-terracota text-white text-xs font-bold px-3 py-1 rounded-full">
                    Destaque
                  </span>
                )}

                <div className="absolute top-3 left-3 text-3xl">{cat.emoji}</div>
              </div>

              {/* Content */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-b-2xl">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-bold text-white text-xl">{cat.name}</h3>
                  <span className="text-terracota font-semibold text-sm whitespace-nowrap ml-2 mt-1">
                    {cat.price}
                  </span>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{cat.description}</p>
                <a
                  href={siteConfig.beefooodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-terracota hover:text-terracota-light font-semibold text-sm group/link transition-colors"
                >
                  Pedir na loja online
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-white/50 mb-4">Ver todos os sabores e preços</p>
          <a
            href={siteConfig.beefooodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base px-10 py-4"
          >
            <span>🛒</span>
            Acessar cardápio completo
          </a>
        </div>
      </div>
    </section>
  )
}
