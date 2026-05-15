'use client'

import { useState } from 'react'
import SpinWheel from './components/SpinWheel'

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#F0B27A', '#85C1E9', '#82E0AA',
]

const DEFAULT_ITEMS = ['Cola', 'Pepsi', 'Fanta', 'Sprite', '7UP', 'Mirinda']

export default function Home() {
  const [items, setItems] = useState<string[]>(DEFAULT_ITEMS)
  const [input, setInput] = useState('')
  const [winner, setWinner] = useState<string | null>(null)
  const [showWinner, setShowWinner] = useState(false)

  const add = () => {
    const val = input.trim()
    if (!val || items.includes(val) || items.length >= 12) return
    setItems(prev => [...prev, val])
    setInput('')
    setWinner(null)
    setShowWinner(false)
  }

  const remove = (i: number) => {
    setItems(prev => prev.filter((_, idx) => idx !== i))
    setWinner(null)
    setShowWinner(false)
  }

  const handleWinner = (w: string) => {
    setWinner(w)
    setShowWinner(true)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-8">

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">🥤 Farqi Yuq</h1>
          <p className="text-white/50 text-sm">Qaysi ichimlikni olishni bilmaysizmi? G&apos;ildirak tanlaydi!</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start justify-center">

          {/* Wheel */}
          <div className="w-full max-w-[420px] flex-shrink-0">
            <SpinWheel items={items} onSpinEnd={handleWinner} />
          </div>

          {/* Items panel */}
          <div className="w-full max-w-[320px] bg-white/10 backdrop-blur-sm rounded-2xl p-5">
            <h2 className="font-semibold text-lg mb-4">Ichimliklar ro&apos;yxati</h2>

            <div className="flex gap-2 mb-4">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && add()}
                placeholder="Ichimlik nomi..."
                maxLength={20}
                className="flex-1 bg-white/20 rounded-xl px-4 py-2 text-sm placeholder-white/40 outline-none focus:bg-white/30 transition"
              />
              <button
                onClick={add}
                disabled={!input.trim() || items.length >= 12}
                className="w-10 h-10 bg-green-500 hover:bg-green-400 rounded-xl font-bold text-xl flex items-center justify-center disabled:opacity-40 transition flex-shrink-0"
              >
                +
              </button>
            </div>

            <ul className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-2 text-sm"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ background: COLORS[i % COLORS.length] }}
                    />
                    <span className="truncate">{item}</span>
                  </div>
                  <button
                    onClick={() => remove(i)}
                    className="text-white/30 hover:text-red-400 transition text-lg leading-none ml-2 flex-shrink-0"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>

            <p className="text-white/30 text-xs mt-3 text-right">{items.length} / 12 ta</p>

            {items.length < 2 && (
              <p className="text-yellow-400 text-xs mt-2 text-center">
                Aylantirish uchun kamida 2 ta ichimlik kerak
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Winner overlay */}
      {showWinner && winner && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowWinner(false)}
        >
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-8 text-center shadow-2xl max-w-xs w-full">
            <p className="text-6xl mb-3">🎉</p>
            <p className="text-black/60 font-semibold text-base">Tanlandi:</p>
            <p className="text-black font-bold text-4xl mt-1 break-words">{winner}</p>
            <p className="text-black/40 text-xs mt-5">Yopish uchun bosing</p>
          </div>
        </div>
      )}
    </main>
  )
}
