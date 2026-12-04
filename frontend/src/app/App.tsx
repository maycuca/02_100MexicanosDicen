import { createBrowserRouter, RouterProvider } from 'react-router'
import { BASE_PATH } from '../shared/config/basePath'
import { routes } from './routes'

const router = createBrowserRouter(routes, { basename: BASE_PATH }) // spec 013, AC-153

export function App() {
  return <RouterProvider router={router} />
}
