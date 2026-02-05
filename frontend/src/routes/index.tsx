import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexComponent,
})

function IndexComponent() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">ConnectRPC Demo</h1>
      <p className="text-gray-600">
        This demo showcases two gRPC services using ConnectRPC and TanStack Router.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Greet Service</h2>
          <p className="text-gray-600 mb-4">
            Simple greeting API - send a name and get a personalized greeting back.
          </p>
          <a
            href="/greet"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Try Greet Service
          </a>
        </div>

        <div className="border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Poker Game</h2>
          <p className="text-gray-600 mb-4">
            Card game API - draw cards and exchange them to build your hand.
          </p>
          <a
            href="/poker"
            className="inline-block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Play Poker
          </a>
        </div>
      </div>
    </div>
  )
}
