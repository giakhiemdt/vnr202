"use client"

import { useEffect, useState } from "react"
import { ChevronUp } from "lucide-react"

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [viewportHeight, setViewportHeight] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320)
    }

    const onResize = () => {
      setViewportHeight(window.innerHeight)
    }

    const onChatbotToggle = (event: Event) => {
      const customEvent = event as CustomEvent<{ open?: boolean }>
      setChatOpen(Boolean(customEvent.detail?.open))
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    window.addEventListener("chatbot:toggle", onChatbotToggle as EventListener)
    onScroll()
    onResize()
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("chatbot:toggle", onChatbotToggle as EventListener)
    }
  }, [])

  const animatedScrollToTop = () => {
    const startY = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0
    if (startY <= 0) return

    // Distance-aware duration: farther -> longer travel but higher average speed.
    const duration = Math.min(1300, Math.max(450, startY * 0.35))
    const startTime = performance.now()

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      const eased = easeOutCubic(progress)
      const nextY = Math.max(0, Math.round(startY * (1 - eased)))

      window.scrollTo(0, nextY)

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        window.scrollTo(0, 0)
      }
    }

    requestAnimationFrame(step)
  }

  const collapsedBottom = 20 + 56 + 12
  const expandedPanelHeight = Math.min(540, viewportHeight * 0.72)
  const expandedBottom = Math.round(20 + expandedPanelHeight + 12)
  const bottomOffset = chatOpen ? expandedBottom : collapsedBottom

  return (
    <button
      type="button"
      onClick={animatedScrollToTop}
      className={`fixed right-5 z-[90] w-14 h-14 rounded-full bg-secondary text-secondary-foreground shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{ bottom: `${bottomOffset}px` }}
      aria-label="Cuộn lên đầu trang"
      title="Lên đầu trang"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  )
}
