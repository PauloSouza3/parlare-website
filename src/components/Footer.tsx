import { siteConfig } from '../config/site'

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-terracota rounded-full flex items-center justify-center">
                <span className="text-white font-black text-xl leading-none">!</span>
              </div>
              <span className="font-display font-black text-3xl text-white tracking-tight">
                PARLARE<span className="text-terracota">!</span>
              </span>
            </div>
            <p className="text-white/50 leading-relaxed text-sm max-w-sm">
              Pizza em Cone em Recife. Sabor que fala por si, formato que você nunca vai esquecer. Venha nos visitar nas Graças!
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              {[
                ['Início', '#inicio'],
                ['Sobre', '#sobre'],
                ['Cardápio', '#cardapio'],
                ['Experiência', '#experiencia'],
                ['Localização', '#localizacao'],
                ['Contato', '#contato'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-white/50 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <p className="text-white/30 text-xs uppercase tracking-wide mb-0.5">Endereço</p>
                <p className="text-white/60">{siteConfig.address}, {siteConfig.neighborhood}</p>
                <p className="text-white/60">{siteConfig.city}</p>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-terracota transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  {siteConfig.instagram}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.beefooodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-terracota transition-colors flex items-center gap-2"
                >
                  🛒 Loja online
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Parlare Pizza em Cone. Todos os direitos reservados.</p>
          <p className="text-center">
            Website institucional desenvolvido para fortalecer a presença digital da Parlare.
          </p>
        </div>
      </div>
    </footer>
  )
}
