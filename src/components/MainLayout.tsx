import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import Footer from './Footer'
import Header, { type NavItem } from './Header'
import type { RootState } from '../redux/store'

const SITE_NAME = 'Your Name'

const NAV_ITEMS: NavItem[] = [
  { label: 'Blog', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Newsletter', to: '/newsletter' },
]

const SOCIAL_LINKS: NavItem[] = [
  { label: 'Twitter', to: 'https://twitter.com' },
  { label: 'LinkedIn', to: 'https://linkedin.com' },
  { label: 'Email', to: 'mailto:hello@example.com' },
  { label: 'RSS feed', to: '#' },
  { label: 'Add to Feedly', to: 'https://feedly.com' },
]

export default function MainLayout() {
  const isDark = useSelector((state: RootState) => state.theme.isDark)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] dark:bg-[#090D1F] dark:text-white">
      <Header siteName={SITE_NAME} items={NAV_ITEMS} />
      <main>
        <Outlet />
      </main>
      <Footer year={2023} links={SOCIAL_LINKS} />
      <ScrollRestoration />
    </div>
  )
}