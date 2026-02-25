"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const [parallaxY, setParallaxY] = useState(0)

  useEffect(() => {
    let rafId = 0

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        setParallaxY(window.scrollY * 0.2)
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.12] will-change-transform" style={{ transform: `translateY(${parallaxY}px)` }}>
        <div className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.04) 35px, rgba(255,255,255,0.04) 70px)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 text-sm font-medium tracking-widest uppercase border border-primary-foreground/30 text-primary-foreground/80 rounded-sm">
            Lịch sử Đảng Cộng sản Việt Nam
          </span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight text-balance mb-6">
          Sự chuyển hướng chiến lược của Đảng giai đoạn 1936&ndash;1939
        </h1>

        <div className="w-24 h-0.5 bg-accent mx-auto mb-6" />

        <p className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto leading-relaxed font-serif italic text-pretty">
          {'Biểu hiện của tư duy "nắm bắt thời cơ – linh hoạt phương pháp cách mạng"'}
        </p>

        <div className="mt-12 text-primary-foreground/50">
          <span className="text-sm tracking-wider uppercase block mb-3">Thuyết trình</span>
          <div className="w-px h-12 bg-primary-foreground/30 mx-auto" />
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => {
          document.getElementById("mo-dau")?.scrollIntoView({ behavior: "smooth" })
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 hover:text-primary-foreground transition-colors cursor-pointer"
        aria-label="Cuộn xuống"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </button>
    </section>
  )
}
