import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import ComingSoonPage from './pages/ComingSoonPage'
import HomePage from './pages/HomePage'
import PostDetailsPage from './pages/PostDetailsPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'posts/:id', element: <PostDetailsPage /> },
      { path: '*', element: <ComingSoonPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}