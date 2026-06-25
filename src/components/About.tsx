export default function About() {
  const diferenciais = [
    {
      icon: '🍦',
      title: 'Formato único',
      desc: 'Pizza em cone: prática, diferente e deliciosa. Você segura, você come, você se apaixona.',
    },
    {
      icon: '🌆',
      title: 'Marca urbana',
      desc: 'Visual forte, ambiente instagramável e uma identidade que ninguém esquece.',
    },
    {
      icon: '🧑‍🍳',
      title: 'Sabores autorais',
      desc: 'De Tradicionale a Maestria, cada cone é uma experiência gastronômica.',
    },
    {
      icon: '📍',
      title: 'Coração das Graças',
      desc: 'No coração de Recife, num espaço pensado pra você curtir cada mordida.',
    },
  ]

  return (
    <section id="sobre" className="py-20 md:py-28 bg-cream-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="./images/img4.jpg"
                alt="Balcão da Parlare com logo iluminado"
                className="rounded-2xl object-cover w-full aspect-[3/4] shadow-2xl"
              />
              <div className="flex flex-col gap-4 pt-10">
                <img
                  src="./images/img2.jpg"
                  alt="Logo Parlare em balão de fala"
                  className="rounded-2xl object-cover w-full aspect-square shadow-xl"
                />
                <img
                  src="./images/img1.jpg"
                  alt="Fachada Parlare com neon"
                  className="rounded-2xl object-cover w-full aspect-square shadow-xl"
                />
              </div>
            </div>
            {/* Floating tag */}
            <div className="absolute -bottom-4 -right-4 bg-terracota text-white font-display font-black text-2xl w-20 h-20 rounded-full flex items-center justify-center shadow-xl rotate-12">
              🍕
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-terracota font-semibold text-sm uppercase tracking-widest mb-3">
              Nossa história
            </p>
            <h2 className="section-title text-dark mb-6">
              A pizza que decidiu{' '}
              <span className="text-terracota italic">mudar de forma</span>
            </h2>
            <p className="text-dark/70 text-lg leading-relaxed mb-6">
              A Parlare nasceu de uma ideia simples e poderosa: e se a pizza fosse diferente? Não só no sabor, mas na forma de existir.
            </p>
            <p className="text-dark/70 text-lg leading-relaxed mb-8">
              Criamos uma marca jovem, urbana e cheia de personalidade — que fala, que se impõe, que não passa despercebida. A pizza em cone chegou pra Recife com tudo: sabores autorais, ambiente instagramável e uma experiência que você conta pra todo mundo.
            </p>

            {/* Speech bubble quote */}
            <div className="speech-bubble bg-white p-6 mb-8 shadow-lg inline-block">
              <p className="font-display font-bold text-xl text-dark leading-snug">
                "Sabor que fala por si.{' '}
                <span className="text-terracota">Formato que você nunca vai esquecer.</span>"
              </p>
            </div>

            {/* Diferenciais */}
            <div className="grid grid-cols-2 gap-4">
              {diferenciais.map(({ icon, title, desc }) => (
                <div key={title} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-2xl mb-2">{icon}</div>
                  <h3 className="font-semibold text-dark mb-1">{title}</h3>
                  <p className="text-dark/60 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
