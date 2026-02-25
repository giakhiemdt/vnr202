"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"

const NAV_ITEMS = [
  { id: "mo-dau", label: "I. Mở đầu" },
  { id: "boi-canh", label: "II. Bối cảnh" },
  { id: "tu-duy", label: "III. Tư duy chiến lược" },
  { id: "phu-hop", label: "IV. Vì sao phù hợp?" },
  { id: "ban-chat", label: "V. Bản chất" },
  { id: "lien-he", label: "VI. Liên hệ" },
  { id: "ket-luan", label: "VII. Kết luận" },
]

export function StickyNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 })
  const desktopNavRef = useRef<HTMLDivElement | null>(null)
  const navButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
      const maxScrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScrollable > 0 ? (window.scrollY / maxScrollable) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, progress)))

      const sections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id)
        if (!el) return { id: item.id, top: 0 }
        return { id: item.id, top: el.getBoundingClientRect().top }
      })

      const active = sections
        .filter((s) => s.top <= 200)
        .sort((a, b) => b.top - a.top)[0]

      if (active) setActiveSection(active.id)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMobileOpen(false)
  }

  useEffect(() => {
    if (!isScrolled) return

    const updatePill = () => {
      const activeId = activeSection || NAV_ITEMS[0].id
      const activeButton = navButtonRefs.current[activeId]
      const navContainer = desktopNavRef.current
      if (!activeButton || !navContainer) {
        setPillStyle((prev) => ({ ...prev, opacity: 0 }))
        return
      }

      const buttonRect = activeButton.getBoundingClientRect()
      const containerRect = navContainer.getBoundingClientRect()
      setPillStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
        opacity: 1,
      })
    }

    updatePill()
    window.addEventListener("resize", updatePill)
    return () => window.removeEventListener("resize", updatePill)
  }, [activeSection, isScrolled])

  if (!isScrolled) return null

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm transition-all duration-300">
      <div
        className="absolute top-0 left-0 h-[2px] bg-primary/80 transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden
      />
      <div className="max-w-6xl mx-auto px-4">
        {/* Desktop */}
        <div className="hidden lg:flex items-center justify-center py-2 overflow-x-auto">
          <div ref={desktopNavRef} className="relative flex items-center gap-1">
            <span
              className="pointer-events-none absolute inset-y-0 rounded-sm bg-primary transition-all duration-300 ease-out"
              style={{ left: pillStyle.left, width: pillStyle.width, opacity: pillStyle.opacity }}
              aria-hidden
            />
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                ref={(el) => {
                  navButtonRefs.current[item.id] = el
                }}
                onClick={() => scrollTo(item.id)}
                className={`relative z-10 px-3 py-1.5 text-sm font-medium whitespace-nowrap rounded-sm transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center justify-between py-3">
          <span className="text-sm font-serif font-semibold text-foreground">1936&ndash;1939</span>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1 text-muted-foreground cursor-pointer"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden pb-3 border-t border-border">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`block w-full text-left px-3 py-2 text-sm transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
