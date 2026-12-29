import type { Post } from '../redux/slices/blogSlice'
import PostCard from './PostCard'

interface PostSidebarProps {
  title: string
  posts: Post[]
}

export default function PostSidebar({ title, posts }: PostSidebarProps) {
  return (
    <>
      <h2 className="mb-8 text-2xl font-semibold">{title}</h2>

      <div className="flex flex-col gap-8">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} variant="sidebar" />
        ))}
      </div>
    </>
  )
}