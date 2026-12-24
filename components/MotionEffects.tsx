"use client"

import { useEffect } from "react"

const CARD_SELECTOR = ".surface-card, .project-card, .tilt-card"

export default function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const finePointer = window.matchMedia("(pointer: fine)").matches
    if (reduceMotion || !finePointer) return

    const resetCard = (card: HTMLElement) => {
      card.style.transform = ""
      card.style.removeProperty("--mx")
      card.style.removeProperty("--my")
    }

    const onMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      const card = target?.closest(CARD_SELECTOR) as HTMLElement | null
      if (!card) return

      const rect = card.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const rotateX = ((y / rect.height) - 0.5) * -5
      const rotateY = ((x / rect.width) - 0.5) * 6

      card.style.setProperty("--mx", `${x}px`)
      card.style.setProperty("--my", `${y}px`)
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`
    }

    const onOut = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      const card = target?.closest(CARD_SELECTOR) as HTMLElement | null
      if (!card) return
      const next = event.relatedTarget as Node | null
      if (next && card.contains(next)) return
      resetCard(card)
    }

    document.addEventListener("pointermove", onMove)
    document.addEventListener("pointerout", onOut)
    return () => {
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerout", onOut)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <span className="ambient-orb ambient-orb-a" />
      <span className="ambient-orb ambient-orb-b" />
      <span className="ambient-orb ambient-orb-c" />
    </div>
  )
}
