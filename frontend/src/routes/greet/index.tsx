import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { greetClient } from '@/lib/api-clients'

export const Route = createFileRoute('/greet/')({
  component: GreetComponent,
})

function GreetComponent() {
  const [inputValue, setInputValue] = useState('')
  const [greeting, setGreeting] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    setIsLoading(true)
    setError('')

    try {
      const res = await greetClient.greet({ name: inputValue })
      setGreeting(res.greeting)
      setInputValue('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch greeting')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-4">Greet Service</h1>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Enter your name:
          </label>
          <input
            id="name"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="John Doe"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isLoading ? 'Sending...' : 'Send Greeting'}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      {greeting && (
        <div className="mt-4 p-4 bg-green-100 text-green-700 rounded">
          {greeting}
        </div>
      )}
    </div>
  )
}
