import type { NavItem } from './Header'

interface FooterProps {
  year: number
  links: NavItem[]
}

export default function Footer({ year, links }: FooterProps) {
  return (
    <footer className="mx-auto flex max-w-[1280px] flex-col-reverse items-center gap-[26px] px-8 pt-12 pb-[22px] text-xl md:flex-row md:gap-4 md:pt-[89px] md:pb-7 lg:pt-[59px]">
      <p>© {year}</p>
      <ul className="flex flex-col items-center gap-2.5 md:flex-row md:flex-wrap md:gap-4">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.to} className="hover:underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}