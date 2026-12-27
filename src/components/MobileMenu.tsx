import { Link } from 'react-router-dom'
import { CloseIcon } from './Icons'
import ThemeToggle from './ThemeToggle'
import type { NavItem } from './Header'

interface MobileMenuProps {
  siteName: string;
  items: NavItem[];
  onClose: () => void;
}

export default function MobileMenu({ siteName, items, onClose }: MobileMenuProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-white text-lg md:hidden dark:bg-[#090D1F]"
    >
      <Link to="/" onClick={onClose} className="font-semibold">
        {siteName}
      </Link>

      <nav className="mt-[58px]">
        <ul className="flex flex-col items-center gap-8">
          {items.map((item) => (
            <li key={item.to}>
              <Link to={item.to} onClick={onClose}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6.5">
        <ThemeToggle />
      </div>

      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute bottom-6 cursor-pointer"
      >
        <CloseIcon className="size-6" />
      </button>
    </div>
  )
}