import { Link } from 'react-router-dom'
import type { Post } from '../redux/slices/blogSlice'
import CategoryTag from './CategoryTag'
import { ArrowUpRightIcon } from './Icons'

interface PostCardProps {
  post: Post
  variant?: 'featured' | 'side' | 'wide' | 'grid' | 'sidebar'
}

const CARD = {
  featured: 'flex flex-col gap-6 xl:gap-8',
  side: 'flex flex-col gap-6 md:flex-row',
  wide: 'flex flex-col gap-6 xl:grid xl:grid-cols-2 xl:gap-8',
  grid: 'flex flex-col gap-8',
  sidebar: 'flex flex-col gap-8',
}

const IMAGE = {
  featured: 'h-[228px] w-full',
  side: 'h-[200px] w-full max-w-80 shrink-0 md:w-80',
  wide: 'h-[200px] w-full md:h-[188px] xl:h-[246px]',
  grid: 'h-60 w-full',
  sidebar: 'h-[228px] w-full md:h-[204px]',
}

export default function PostCard({ post, variant = 'grid' }: PostCardProps) {
  const isSide = variant === 'side'

  return (
    <article>
      <Link to={`/posts/${post.id}`} className={`group ${CARD[variant]}`}>
        <img src={post.image} alt="" className={`object-cover ${IMAGE[variant]}`} />

        <div className={isSide ? 'md:flex-1' : ''}>
          <p className="text-sm font-semibold text-[#6941C6]">{post.date}</p>

          <div className="mt-3 flex items-start justify-between gap-4">
            <h3 className={`font-semibold group-hover:underline ${isSide ? 'text-lg' : 'text-2xl'}`}>
              {post.title}
            </h3>
            {!isSide && <ArrowUpRightIcon className="mx-[5px] mt-[9px] size-3.5 shrink-0" />}
          </div>

          <p
            className={`text-[#667085] dark:text-[#C0C5D0] ${isSide ? 'mt-2 line-clamp-3' : 'mt-3'} ${variant === 'wide' ? 'xl:pr-3' : ''}`}
          >
            {post.excerpt}
            {post.excerptMore && variant !== 'sidebar' && <span className="hidden md:inline"> {post.excerptMore}</span>}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2 max-md:-mr-6">
            {post.categories.map((category) => (
              <CategoryTag key={category.name} {...category} />
            ))}
          </ul>
        </div>
      </Link>
    </article>
  )
}