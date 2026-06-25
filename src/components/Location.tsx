import { siteConfig } from '../config/site'

export default function Location() {
  return (
    <section id="localizacao" className="py-20 md:py-28 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Info */}
          <div>
            <p className="text-terracota font-semibold text-sm uppercase tracking-widest mb-3">
              Onde estamos
            </p>
            <h2 className="section-title text-white mb-8">
              Venha visitar a{' '}
              <span className="text-terracota italic">Parlare</span>
            </h2>

            {/* Address */}
            <div className="flex gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-terracota/20 flex items-center justify-center text-2xl flex-shrink-0">
                📍
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Endereço</h3>
                <p className="text-white/60 leading-relaxed">
                  {siteConfig.address}<br />
                  {siteConfig.neighborhood} — {siteConfig.city}
                </p>
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-terracota hover:text-terracota-light text-sm font-semibold mt-2 transition-colors"
                >
                  Abrir no Google Maps →
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-terracota/20 flex items-center justify-center text-2xl flex-shrink-0">
                🕐
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Horários de funcionamento</h3>
                <div className="space-y-1">
                  {siteConfig.hours.map(({ days, time }) => (
                    <div key={days} className="flex justify-between gap-4 text-sm">
                      <span className="text-white/60">{days}</span>
                      <span className="text-white font-medium">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Phone/WhatsApp */}
            {(siteConfig.phone || siteConfig.whatsapp) && (
              <div className="flex gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-terracota/20 flex items-center justify-center text-2xl flex-shrink-0">
                  📞
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Contato</h3>
                  {siteConfig.phone && (
                    <p className="text-white/60 text-sm">{siteConfig.phone}</p>
                  )}
                  {siteConfig.whatsapp && (
                    <a
                      href={siteConfig.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-terracota hover:text-terracota-light text-sm font-semibold mt-1 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Map placeholder */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-96 lg:h-full min-h-80">
            <img
              src="./images/img7.jpg"
              alt="Fachada da Parlare"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-dark/50 flex flex-col items-center justify-center gap-4">
              <div className="text-5xl">📍</div>
              <p className="text-white font-display font-bold text-xl text-center">
                Rua do Futuro, 504<br />Graças — Recife/PE
              </p>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Abrir no Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
