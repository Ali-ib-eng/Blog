import { useSelector } from 'react-redux'
import Newsletter from '../components/Newsletter'
import PostCard from '../components/PostCard'
import type { RootState } from '../redux/store'
export default function NewsletterPage() {
  const posts = useSelector((state: RootState) => state.blog.posts)
  const recentPosts = posts.slice(0, 3)
  const allPosts = posts.slice(4, 7)

  return (
    <div className="mx-auto max-w-[1280px] px-8 md:pt-[42px] lg:pt-[10px]">
      <Newsletter
        label="Newsletters"
        title="Stories and interviews"
        description="Subscribe to learn about new product features, the latest in technology, solutions, and updates."
      />

      <section className="mt-[50px] md:hidden">
        <h2 className="mb-8 text-2xl font-semibold">Recent blog posts</h2>
        <div className="flex flex-col gap-8">
          {recentPosts.map((post, index) => (
            <PostCard key={post.id} post={post} variant={index === 0 ? 'featured' : 'side'} />
          ))}
        </div>
      </section>

      <section className="hidden md:mt-[72px] md:block lg:mt-[60px]">
        <h2 className="mb-8 text-2xl font-semibold">All blog posts</h2>
        <div className="grid gap-x-4 gap-y-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {allPosts.map((post, index) => (
            <div key={post.id} className={index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}