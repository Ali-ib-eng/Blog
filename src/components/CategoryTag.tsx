import type { Category, TagColor } from '../redux/slices/blogSlice'
const COLORS: Record<TagColor, string> = {
  purple: 'bg-[#F9F5FF] text-[#6941C6]',
  blue: 'bg-[#EEF4FF] text-[#3538CD]',
  pink: 'bg-[#FDF2FA] text-[#C11574]',
  sky: 'bg-[#F0F9FF] text-[#026AA2]',
  green: 'bg-[#ECFDF3] text-[#027A48]',
  navy: 'bg-[#F8F9FC] text-[#363F72]',
  orange: 'bg-[#FFF6ED] text-[#C4320A]',
  rose: 'bg-[#FFF1F3] text-[#C01048]',
}

export default function CategoryTag({ name, color }: Category) {
  return (
    <li className={`rounded-full px-2.5 py-0.5 text-sm font-medium ${COLORS[color]}`}>{name}</li>
  )
}