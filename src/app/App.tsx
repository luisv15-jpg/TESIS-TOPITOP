import { PrimeReactProvider } from 'primereact/api'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { routes } from './routes'

// Compilada para una subruta (VITE_BASE), el router la usa como base; si no, la raíz.
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

export function App() {
  return (
    <PrimeReactProvider value={{ ripple: false }}>
      <RouterProvider router={router} />
    </PrimeReactProvider>
  )
}
