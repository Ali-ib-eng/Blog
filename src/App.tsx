import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import ComingSoonPage from './pages/ComingSoonPage'
import HomePage from './pages/HomePage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: '*', element: <ComingSoonPage /> },
    ],
  },
])

export default function App() {
  return(
    <RouterProvider router={router} />
  )  
}