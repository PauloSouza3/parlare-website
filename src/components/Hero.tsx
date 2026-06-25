import { siteConfig } from '../config/site'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-dark"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="./images/img7.jpg"
          alt="Fachada da Parlare Pizza em Cone"
          className="w-full h-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
      </div>

      {/* Decorative teal shape */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-teal/20 clip-diagonal hidden xl:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-terracota/20 border border-terracota/40 text-terracota text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-terracota animate-pulse" />
            Pizza em Cone — Graças, Recife
          </div>

          {/* Headline */}
          <h1 className="font-display font-black text-white text-5xl sm:text-6xl md:text-7xl leading-[0.95] mb-6">
            Pra que{' '}
            <span className="text-terracota italic">redonda?</span>
            <br />
            A vida já dá{' '}
            <br className="hidden sm:block" />
            voltas demais!
          </h1>

          <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
            A Parlare reinventou a pizza: agora ela é em cone. Sabor que fala por si, formato que você nunca vai esquecer.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={siteConfig.beefooodUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-8 py-4"
            >
              <span>🛒</span>
              Pedir agora
            </a>
            <a
              href="#cardapio"
              className="btn-outline text-white border-white/40 hover:border-white text-base px-8 py-4"
            >
              Ver cardápio
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex items-center gap-4 text-white/50 text-sm">
            <div className="flex -space-x-2">
              {['🍕', '🔥', '⭐'].map((e, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-terracota/30 border-2 border-dark flex items-center justify-center text-base">
                  {e}
                </div>
              ))}
            </div>
            <span>Mais de 20 sabores disponíveis</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase">Role para baixo</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
