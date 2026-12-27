import { Link } from 'react-router-dom'

export default function ComingSoonPage() {
  return (
    <div className="px-8 py-32 text-center">
      <h1 className="text-2xl font-semibold">Coming soon</h1>
      <Link to="/" className="mt-4 inline-block text-[#6941C6] underline">
        Back to the blog
      </Link>
    </div>
  )
}