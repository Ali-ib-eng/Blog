import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../redux/slices/themeSlice'
import type { AppDispatch, RootState } from '../redux/store'
import { MoonIcon, SunIcon } from './Icons'

export default function ThemeToggle() {
  const dispatch = useDispatch<AppDispatch>()
  const isDark = useSelector((state: RootState) => state.theme.isDark)

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={() => dispatch(toggleTheme())}
      className="flex h-10 w-24 shrink-0 cursor-pointer items-center justify-between rounded-full bg-[#090D1F] px-4 text-white dark:flex-row-reverse dark:bg-white dark:text-[#090D1F]"
    >
      {isDark ? <MoonIcon className="size-6" /> : <SunIcon className="size-6" />}
      <span className="size-6 rounded-full bg-current" />
    </button>
  )
}