import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { pokerClient } from '@/lib/api-clients'
import type { Card } from '@/gen/poker/v1/models_pb'
import { Rank, Suit } from '@/gen/poker/v1/models_pb'

export const Route = createFileRoute('/poker/')({
  component: PokerComponent,
})

// Helper functions for displaying cards
const suitToSymbol = (suit: Suit): string => {
  switch (suit) {
    case Suit.HEARTS:
      return '♥'
    case Suit.DIAMONDS:
      return '♦'
    case Suit.CLUBS:
      return '♣'
    case Suit.SPADES:
      return '♠'
    default:
      return '?'
  }
}

const rankToString = (rank: Rank): string => {
  switch (rank) {
    case Rank.ACE:
      return 'A'
    case Rank.KING:
      return 'K'
    case Rank.QUEEN:
      return 'Q'
    case Rank.JACK:
      return 'J'
    case Rank.TEN:
      return '10'
    case Rank.NINE:
      return '9'
    case Rank.EIGHT:
      return '8'
    case Rank.SEVEN:
      return '7'
    case Rank.SIX:
      return '6'
    case Rank.FIVE:
      return '5'
    case Rank.FOUR:
      return '4'
    case Rank.THREE:
      return '3'
    case Rank.TWO:
      return '2'
    default:
      return '?'
  }
}

const isRedSuit = (suit: Suit): boolean => {
  return suit === Suit.HEARTS || suit === Suit.DIAMONDS
}

function PokerComponent() {
  const [hand, setHand] = useState<Card[]>([])
  const [selectedIndices, setSelectedIndices] = useState<Set<number>>(
    new Set(),
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [message, setMessage] = useState<string>('')

  const drawCards = async () => {
    setIsLoading(true)
    setError('')
    setMessage('')

    try {
      const res = await pokerClient.draw({ count: 5 })
      setHand(res.cards)
      setSelectedIndices(new Set())
      setMessage('Drew 5 cards!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to draw cards')
    } finally {
      setIsLoading(false)
    }
  }

  const exchangeCards = async () => {
    if (selectedIndices.size === 0) return

    setIsLoading(true)
    setError('')
    setMessage('')

    try {
      const res = await pokerClient.exchange({
        cardIndices: Array.from(selectedIndices),
        currentHand: hand,
      })
      setHand(res.newHand)
      setSelectedIndices(new Set())
      setMessage(`Exchanged ${res.exchangedCards.length} card(s)!`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to exchange cards')
    } finally {
      setIsLoading(false)
    }
  }

  const toggleCardSelection = (index: number) => {
    const newSelected = new Set(selectedIndices)
    if (newSelected.has(index)) {
      newSelected.delete(index)
    } else {
      newSelected.add(index)
    }
    setSelectedIndices(newSelected)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Poker Game</h1>

      <div className="space-y-4">
        <div className="flex gap-4">
          <button
            onClick={drawCards}
            disabled={isLoading}
            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            {hand.length === 0 ? 'Draw 5 Cards' : 'New Hand'}
          </button>

          {hand.length > 0 && (
            <button
              onClick={exchangeCards}
              disabled={isLoading || selectedIndices.size === 0}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              Exchange Selected ({selectedIndices.size})
            </button>
          )}
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {message && (
          <div className="p-4 bg-blue-100 text-blue-700 rounded">{message}</div>
        )}

        {hand.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-2">Your Hand:</h2>
            <div className="flex gap-3">
              {hand.map((card, index) => (
                <button
                  key={index}
                  onClick={() => toggleCardSelection(index)}
                  className={`
                    w-20 h-28 border-2 rounded-lg flex flex-col items-center justify-center
                    text-2xl font-bold transition-all cursor-pointer
                    ${
                      selectedIndices.has(index)
                        ? 'border-blue-500 bg-blue-50 transform -translate-y-2'
                        : 'border-gray-300 hover:border-gray-400'
                    }
                    ${isRedSuit(card.suit) ? 'text-red-600' : 'text-black'}
                  `}
                >
                  <span className="text-sm">{rankToString(card.rank)}</span>
                  <span className="text-3xl">{suitToSymbol(card.suit)}</span>
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Click cards to select them for exchange
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
