interface LogoProps {
  /** Cor do wordmark. Padrão: creme/bege da marca. */
  color?: string
  /** Cor do ponto de exclamação. Padrão: terracota. */
  accent?: string
  /** Layout: 'horizontal' (header/footer) ou 'stacked' (mark quadrado). */
  variant?: 'horizontal' | 'stacked'
  className?: string
}

/**
 * Logo oficial Parlare em versão vetorial.
 * - variant="horizontal": wordmark "PARLARE!" em linha (header e footer)
 * - variant="stacked": mark "PAR / LARE!" empilhado (uso decorativo)
 * Cores controláveis via props para funcionar em fundos claros e escuros.
 */
export default function Logo({
  color = '#F5F0E8',
  accent = '#D4471A',
  variant = 'horizontal',
  className = '',
}: LogoProps) {
  if (variant === 'stacked') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={className}
        role="img"
        aria-label="Parlare"
      >
        <g
          fontFamily='"Playfair Display", Georgia, serif'
          fontWeight={900}
          fill={color}
          transform="rotate(-4 100 100)"
        >
          <text x="40" y="95" fontSize="62" letterSpacing="2">PAR</text>
          <text x="40" y="160" fontSize="62" letterSpacing="2">LARE</text>
        </g>
        {/* Ponto de exclamação inclinado */}
        <g transform="rotate(8 165 110)">
          <rect x="150" y="55" width="22" height="70" rx="8" fill={color} />
          <rect x="150" y="95" width="22" height="45" rx="8" fill={accent} />
          <circle cx="161" cy="152" r="11" fill={accent} />
        </g>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 340 80"
      className={className}
      role="img"
      aria-label="Parlare"
    >
      <text
        x="0"
        y="60"
        fontFamily='"Playfair Display", Georgia, serif'
        fontWeight={900}
        fontSize="64"
        letterSpacing="1"
        fill={color}
      >
        PARLARE
      </text>
      {/* Ponto de exclamação inclinado, característico da marca */}
      <g transform="rotate(10 310 40)">
        <rect x="300" y="14" width="16" height="40" rx="6" fill={accent} />
        <circle cx="308" cy="63" r="8" fill={accent} />
      </g>
    </svg>
  )
}
