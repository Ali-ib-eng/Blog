import type { Post } from '../redux/slices/blogSlice'
import PostCard from './PostCard'

interface RecentPostsProps {
  title: string
  posts: Post[]
}

export default function RecentPosts({ title, posts }: RecentPostsProps) {
  const [featured, first, second, wide] = posts

  return (
    <section>
      <h2 className="mb-8 text-2xl font-semibold">{title}</h2>

      <div className="grid gap-8 xl:grid-cols-2 xl:gap-y-15">
        {featured && <PostCard post={featured} variant="featured" />}

        <div className="flex flex-col gap-8">
          {first && <PostCard post={first} variant="side" />}
          {second && <PostCard post={second} variant="side" />}
        </div>

        {wide && (
          <div className="mt-7 xl:col-span-2 xl:mt-0">
            <PostCard post={wide} variant="wide" />
          </div>
        )}
      </div>
    </section>
  )
}