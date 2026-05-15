'use client'

import { useRef, useEffect, useState, useCallback } from 'react'

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#F0B27A', '#85C1E9', '#82E0AA',
]

interface Props {
  items: string[]
  onSpinEnd: (winner: string) => void
}

export default function SpinWheel({ items, onSpinEnd }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [spinning, setSpinning] = useState(false)
  const rotationRef = useRef(0)
  const rafRef = useRef<number>(0)

  const draw = useCallback((rotation: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const w = canvas.width
    const h = canvas.height
    const cx = w / 2
    const cy = h / 2
    const r = Math.min(cx, cy) - 24

    ctx.clearRect(0, 0, w, h)

    if (items.length === 0) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255,255,255,0.1)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.3)'
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.fillStyle = 'rgba(255,255,255,0.4)'
      ctx.font = '14px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText("Ichimlik qo'shing", cx, cy)
      return
    }

    const n = items.length
    const arc = (Math.PI * 2) / n

    // Draw shadow
    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.4)'
    ctx.shadowBlur = 20

    for (let i = 0; i < n; i++) {
      const start = rotation + i * arc
      const end = start + arc

      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.fillStyle = COLORS[i % COLORS.length]
      ctx.fill()
    }
    ctx.restore()

    // Segment borders
    for (let i = 0; i < n; i++) {
      const start = rotation + i * arc
      const end = start + arc
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'
      ctx.lineWidth = 2
      ctx.stroke()
    }

    // Text labels
    for (let i = 0; i < n; i++) {
      const mid = rotation + i * arc + arc / 2
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(mid)
      ctx.textAlign = 'right'
      ctx.fillStyle = 'rgba(0,0,0,0.75)'
      const fontSize = n > 8 ? 11 : n > 5 ? 13 : 15
      ctx.font = `bold ${fontSize}px sans-serif`
      const label = items[i].length > 14 ? items[i].slice(0, 14) + '…' : items[i]
      ctx.fillText(label, r - 12, 5)
      ctx.restore()
    }

    // Outer ring
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'
    ctx.lineWidth = 4
    ctx.stroke()

    // Center circle
    ctx.beginPath()
    ctx.arc(cx, cy, 22, 0, Math.PI * 2)
    ctx.fillStyle = '#1a1a2e'
    ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'
    ctx.lineWidth = 3
    ctx.stroke()

    // Center dot
    ctx.beginPath()
    ctx.arc(cx, cy, 8, 0, Math.PI * 2)
    ctx.fillStyle = '#FFD700'
    ctx.fill()

    // Pointer (right side, pointing left)
    const pointerX = cx + r + 22
    ctx.beginPath()
    ctx.moveTo(pointerX, cy - 14)
    ctx.lineTo(pointerX, cy + 14)
    ctx.lineTo(cx + r + 4, cy)
    ctx.closePath()
    ctx.fillStyle = '#FF3B30'
    ctx.fill()
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 2
    ctx.stroke()
  }, [items])

  useEffect(() => {
    draw(rotationRef.current)
  }, [items, draw])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const spin = () => {
    if (spinning || items.length < 2) return
    setSpinning(true)

    const extraSpins = 6 + Math.random() * 5
    const randomAngle = Math.random() * Math.PI * 2
    const totalDelta = extraSpins * Math.PI * 2 + randomAngle
    const startRot = rotationRef.current
    const duration = 4000
    const startTime = performance.now()

    const animate = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 4)
      rotationRef.current = startRot + totalDelta * eased
      draw(rotationRef.current)

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setSpinning(false)
        const n = items.length
        const TWO_PI = Math.PI * 2
        const normRot = ((rotationRef.current % TWO_PI) + TWO_PI) % TWO_PI
        const arc = TWO_PI / n
        const winnerIdx = Math.floor(((TWO_PI - normRot) % TWO_PI) / arc) % n
        onSpinEnd(items[winnerIdx])
      }
    }

    rafRef.current = requestAnimationFrame(animate)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <canvas
        ref={canvasRef}
        width={380}
        height={380}
        className="w-full max-w-[380px] drop-shadow-2xl"
      />
      <button
        onClick={spin}
        disabled={spinning || items.length < 2}
        className="px-10 py-4 rounded-full font-bold text-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-xl hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
      >
        {spinning ? '⏳ Aylanmoqda...' : '🎯 AYLANTIR!'}
      </button>
    </div>
  )
}
