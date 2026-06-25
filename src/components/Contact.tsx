import { useState } from 'react'
import { siteConfig } from '../config/site'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // mailto fallback — sem backend
    const subject = encodeURIComponent(`Contato via site — ${form.name}`)
    const body = encodeURIComponent(
      `Nome: ${form.name}\nE-mail: ${form.email}\n\nMensagem:\n${form.message}`
    )
    window.location.href = `mailto:${siteConfig.email || 'contato@parlare.com.br'}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const channels = [
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      label: 'Instagram',
      value: '@parlare.br',
      href: siteConfig.instagramUrl,
    },
    {
      icon: <span className="text-2xl">🛒</span>,
      label: 'Loja online',
      value: 'Cardápio Beefood',
      href: siteConfig.beefooodUrl,
    },
    ...(siteConfig.whatsapp
      ? [{
          icon: (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          ),
          label: 'WhatsApp',
          value: siteConfig.phone || 'Fale conosco',
          href: siteConfig.whatsapp,
        }]
      : []),
  ]

  return (
    <section id="contato" className="py-20 md:py-28 bg-cream-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <p className="text-terracota font-semibold text-sm uppercase tracking-widest mb-3">
              Fale com a gente
            </p>
            <h2 className="section-title text-dark mb-6">
              A Parlare quer{' '}
              <span className="text-terracota italic">ouvir você</span>
            </h2>
            <p className="text-dark/60 text-lg leading-relaxed mb-10">
              Tem dúvidas, sugestões ou quer saber mais sobre a Parlare? Escolha o canal que preferir — a gente responde!
            </p>

            <div className="space-y-4">
              {channels.map(({ icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow group"
                >
                  <div className="w-12 h-12 bg-terracota/10 rounded-xl flex items-center justify-center text-terracota group-hover:bg-terracota group-hover:text-white transition-colors">
                    {icon}
                  </div>
                  <div>
                    <p className="text-dark/50 text-xs uppercase tracking-wide">{label}</p>
                    <p className="font-semibold text-dark">{value}</p>
                  </div>
                  <span className="ml-auto text-dark/30 group-hover:text-terracota transition-colors">→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-white rounded-2xl p-10 text-center shadow-lg h-full flex flex-col items-center justify-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="font-display font-bold text-2xl text-dark mb-2">Mensagem enviada!</h3>
                <p className="text-dark/60">Obrigado pelo contato. A Parlare responde em breve!</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
                  className="mt-6 text-terracota hover:text-terracota-dark font-semibold transition-colors"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 shadow-lg space-y-5"
                aria-label="Formulário de contato"
              >
                <h3 className="font-display font-bold text-2xl text-dark">Enviar mensagem</h3>

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark/70 mb-1.5">
                    Seu nome
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="João Silva"
                    className="w-full border border-dark/20 rounded-xl px-4 py-3 text-dark focus:outline-none focus:ring-2 focus:ring-terracota/50 focus:border-terracota transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark/70 mb-1.5">
                    E-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="joao@email.com"
                    className="w-full border border-dark/20 rounded-xl px-4 py-3 text-dark focus:outline-none focus:ring-2 focus:ring-terracota/50 focus:border-terracota transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark/70 mb-1.5">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Escreva sua mensagem..."
                    className="w-full border border-dark/20 rounded-xl px-4 py-3 text-dark focus:outline-none focus:ring-2 focus:ring-terracota/50 focus:border-terracota transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center py-4">
                  Enviar mensagem
                </button>
                <p className="text-dark/40 text-xs text-center">
                  Ao enviar, seu cliente de e-mail será aberto para confirmação.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
