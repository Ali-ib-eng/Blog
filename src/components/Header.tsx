import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { MenuIcon } from './Icons'
import MobileMenu from './MobileMenu'
import ThemeToggle from './ThemeToggle'

export interface NavItem {
  label: string
  to: string
}

interface HeaderProps {
  siteName: string
  items: NavItem[]
}

export default function Header({ siteName, items }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="mx-auto max-w-[1280px]">
      <div className="flex h-[92px] items-center justify-between pr-6 pb-5 pl-5 md:h-[110px] md:pr-5 md:pb-7 lg:h-[140px] lg:px-8 lg:pb-5">
        <Link to="/" className="text-lg font-semibold lg:text-xl">
          {siteName}
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <nav>
            <ul className="flex gap-8 text-lg lg:text-xl">
              {items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end
                    className="border-b border-transparent pb-0.5 lg:dark:aria-[current=page]:border-current lg:dark:aria-[current=page]:font-bold"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
          className="cursor-pointer md:hidden"
        >
          <MenuIcon className="size-6" />
        </button>
      </div>

      {isMenuOpen && <MobileMenu siteName={siteName} items={items} onClose={() => setIsMenuOpen(false)} />}
    </header>
  )
}