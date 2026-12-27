interface IconProps {
  className?: string
}

const base = {
  fill: 'none',
  stroke: 'currentColor',
  'aria-hidden': true,
} as const

export const ArrowUpRightIcon = ({ className }: IconProps) => (
  <svg {...base} viewBox="0 0 14 14" strokeWidth="2" className={className}>
    <path d="M1.5 12.5 12.5 1.5M3 1.5h9.5V11" />
  </svg>
)

export const ArrowLeftIcon = ({ className }: IconProps) => (
  <svg {...base} viewBox="0 0 20 20" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15.8 10H4.2M10 15.8 4.2 10 10 4.2" />
  </svg>
)

export const ArrowRightIcon = ({ className }: IconProps) => (
  <svg {...base} viewBox="0 0 20 20" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4.2 10h11.6M10 4.2l5.8 5.8-5.8 5.8" />
  </svg>
)

export const SunIcon = ({ className }: IconProps) => (
  <svg {...base} viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" className={className}>
    <circle cx="12" cy="12" r="6" />
    <path strokeWidth="2" d="M12 1.5v.1M12 22.4v.1M1.5 12h.1M22.4 12h.1M4.6 4.6l.1.1M19.3 19.3l.1.1M4.6 19.4l.1-.1M19.3 4.7l.1-.1" />
  </svg>
)

export const MoonIcon = ({ className }: IconProps) => (
  <svg {...base} viewBox="0 0 24 24" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
)

export const MenuIcon = ({ className }: IconProps) => (
  <svg {...base} viewBox="0 0 24 24" strokeWidth="2.4" strokeLinecap="round" className={className}>
    <path d="M1.2 5.5h21.6M1.2 12h21.6M1.2 18.5h21.6" />
  </svg>
)

export const CloseIcon = ({ className }: IconProps) => (
  <svg {...base} viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" className={className}>
    <path d="M3 3l18 18M21 3 3 21" />
  </svg>
)