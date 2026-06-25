const photos = [
  { src: './images/img1.jpg', alt: 'Fachada da Parlare com neon iluminado', caption: 'Fachada' },
  { src: './images/img4.jpg', alt: 'Balcão interno com logo da Parlare', caption: 'Ambiente' },
  { src: './images/img2.jpg', alt: 'Logo em balão de fala no balcão', caption: 'Identidade' },
  { src: './images/img3.jpg', alt: 'Vitrine externa com slogan', caption: 'Slogan' },
  { src: './images/img5.jpg', alt: 'Embalagem Parlare', caption: 'Embalagem' },
  { src: './images/img6.jpg', alt: 'Cardápio físico da Parlare', caption: 'Cardápio' },
]

export default function Experience() {
  return (
    <section id="experiencia" className="py-20 md:py-28 bg-teal overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-terracota font-semibold text-sm uppercase tracking-widest mb-3">
            Experiência
          </p>
          <h2 className="section-title text-white mb-4">
            Cada detalhe é{' '}
            <span className="text-terracota italic">Parlare</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Do neon da fachada ao cone na mão — a Parlare é uma experiência visual e gastronômica do começo ao fim.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden rounded-2xl group ${
                i === 0 ? 'row-span-2 col-span-1' : ''
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                  i === 0 ? 'h-full min-h-[400px]' : 'h-52 md:h-64'
                }`}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-colors duration-300 flex items-end p-4">
                <span className="text-white font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  {photo.caption}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <p className="text-white/60 mb-4">Siga a gente e veja mais</p>
          <a
            href="https://www.instagram.com/parlare.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 border border-white/20"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            @parlare.br
          </a>
        </div>
      </div>
    </section>
  )
}
