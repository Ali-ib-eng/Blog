import { useDispatch, useSelector } from 'react-redux'
import PageTitle from '../components/PageTitle'
import Pagination from '../components/Pagination'
import PostGrid from '../components/PostGrid'
import RecentPosts from '../components/RecentPosts'
import { setPage } from '../redux/slices/blogSlice'
import type { AppDispatch, RootState } from '../redux/store'

const RECENT_COUNT = 4
const POSTS_PER_PAGE = 6

export default function HomePage() {
  const dispatch = useDispatch<AppDispatch>()
  const { posts, currentPage } = useSelector((state: RootState) => state.blog)

  const recentPosts = posts.slice(0, RECENT_COUNT)
  const otherPosts = posts.slice(RECENT_COUNT)

  const totalPages = Math.ceil(otherPosts.length / POSTS_PER_PAGE)
  const start = (currentPage - 1) * POSTS_PER_PAGE
  const pagePosts = otherPosts.slice(start, start + POSTS_PER_PAGE)

  return (
    <>
      <PageTitle title="The blog" />

      <div className="mx-auto max-w-[1280px] px-8 pt-12 md:pt-[58px] lg:pt-[61px]">
        <RecentPosts title="Recent blog posts" posts={recentPosts} />

        <section className="mt-[61px] md:mt-7 xl:mt-[59px]">
          <h2 className="mb-8 text-2xl font-semibold">All blog posts</h2>
          <PostGrid posts={pagePosts} />
          <div className="mt-8 md:mt-7 lg:mt-[29px]">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => dispatch(setPage(page))}
            />
          </div>
        </section>
      </div>
    </>
  )
}