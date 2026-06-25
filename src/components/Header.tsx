import { useState, useEffect } from 'react'
import { siteConfig } from '../config/site'

const navLinks = [
  { label: 'Início',      href: '#inicio' },
  { label: 'Sobre',       href: '#sobre' },
  { label: 'Cardápio',    href: '#cardapio' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato',     href: '#contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/95 backdrop-blur shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 group" aria-label="Parlare — Início">
          <div className="w-9 h-9 bg-terracota rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="text-white font-black text-lg leading-none">!</span>
          </div>
          <span className="font-display font-black text-2xl text-white tracking-tight">
            PARLARE<span className="text-terracota">!</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegação principal">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-white/80 hover:text-white text-sm font-medium transition-colors relative group"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-terracota group-hover:w-full transition-all duration-200" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.beefooodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm py-2 px-5 hidden sm:inline-flex"
          >
            Pedir agora
          </a>

          {/* Hamburger */}
          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white mt-1 transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white mt-1 transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-dark/98 backdrop-blur transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 border-t border-white/10' : 'max-h-0'
        }`}
      >
        <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Menu mobile">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-white py-2.5 px-3 rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              {label}
            </a>
          ))}
          <a
            href={siteConfig.beefooodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-3 justify-center"
          >
            Pedir agora
          </a>
        </nav>
      </div>
    </header>
  )
}
