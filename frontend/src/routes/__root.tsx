import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

// Root route component
export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <div className="p-4">
        <nav className="flex gap-4 mb-6 border-b pb-4">
          <a href="/" className="text-blue-600 hover:underline">
            Home
          </a>
          <a href="/greet" className="text-blue-600 hover:underline">
            Greet Service
          </a>
          <a href="/poker" className="text-blue-600 hover:underline">
            Poker Game
          </a>
        </nav>
        <Outlet />
      </div>
      <TanStackRouterDevtools />
    </>
  )
}
