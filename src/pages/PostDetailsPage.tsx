import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import ArticleSection from '../components/ArticleSection'
import CategoryTag from '../components/CategoryTag'
import Newsletter from '../components/Newsletter'
import PostSidebar from '../components/PostSidebar'
import type { RootState } from '../redux/store'

const SIDEBAR_COUNT = 9

export default function PostDetailsPage() {
  const { id } = useParams()
  const posts = useSelector((state: RootState) => state.blog.posts)
  const post = posts.find((item) => item.id === Number(id))

  if (!post) {
    return (
      <div className="py-32 text-center">
        <h1 className="text-3xl font-bold">Post not found</h1>
        <Link to="/" className="mt-4 inline-block underline">
          Back to blog
        </Link>
      </div>
    )
  }

  const otherPosts = posts.filter((item) => item.id !== post.id).slice(0, SIDEBAR_COUNT)

  return (
    <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-y-14 px-8 md:grid-cols-[342px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-4 md:pt-[3px] lg:gap-x-8 lg:px-16 lg:pt-[9px]">
      <article className="md:col-start-2 md:row-start-1">
        <p className="text-sm font-semibold text-[#6941C6]">{post.date}</p>
        <h1 className="mt-8 text-4xl leading-8 font-bold lg:max-w-[700px]">{post.title}</h1>
        <img src={post.image} alt="" className="mt-8 w-full" />

        <div className="mt-8 flex flex-col gap-3 text-[#667085] dark:text-[#C0C5D0]">
          {post.sections.map((section, index) => (
            <ArticleSection key={index} {...section} />
          ))}
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {post.categories.map((category) => (
            <CategoryTag key={category.name} {...category} />
          ))}
        </ul>
      </article>

      <aside className="md:col-start-1 md:row-span-2 md:row-start-1">
        <PostSidebar title="Recent blog posts" posts={otherPosts} />
      </aside>

      <div className="md:col-span-2 md:row-start-3 lg:col-span-1 lg:col-start-2 lg:row-start-2">
        <Newsletter
          label="Newsletters"
          title="Stories and interviews"
          description="Subscribe to learn about new product features, the latest in technology, solutions, and updates."
        />
      </div>
    </div>
  )
}