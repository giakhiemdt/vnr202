"use client"

import { useState } from "react"

interface BannerCardProps {
  wishTop: string
  wishBottom: string
  footer: string
  themeClass: string
  poemOffset: "topHigher" | "bottomHigher"
  onClose: () => void
}

const STAR_LAYOUT = [
  { left: "10%", top: "10%", size: "xs", delay: "0.2s" },
  { left: "18%", top: "22%", size: "md", delay: "0.9s" },
  { left: "33%", top: "14%", size: "xs", delay: "1.1s" },
  { left: "48%", top: "8%", size: "lg", delay: "0.55s" },
  { left: "64%", top: "18%", size: "xs", delay: "1.8s" },
  { left: "77%", top: "11%", size: "md", delay: "0.35s" },
  { left: "87%", top: "24%", size: "xs", delay: "1.45s" },
  { left: "13%", top: "42%", size: "xs", delay: "2.1s" },
  { left: "25%", top: "55%", size: "md", delay: "0.75s" },
  { left: "78%", top: "48%", size: "xs", delay: "1.3s" },
  { left: "84%", top: "61%", size: "md", delay: "1.95s" },
  { left: "16%", top: "77%", size: "lg", delay: "0.5s" },
  { left: "35%", top: "72%", size: "xs", delay: "1.65s" },
  { left: "51%", top: "86%", size: "md", delay: "0.95s" },
  { left: "69%", top: "80%", size: "xs", delay: "1.25s" },
  { left: "90%", top: "75%", size: "xs", delay: "2.2s" },
] as const

export function NewYearSideBanners() {
  const [showLeftBanner, setShowLeftBanner] = useState(true)
  const [showRightBanner, setShowRightBanner] = useState(true)

  if (!showLeftBanner && !showRightBanner) {
    return null
  }

  return (
    <aside
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 hidden xl:block"
    >
      <div className="sticky top-[clamp(6.5rem,calc(50vh-15rem),18rem)]">
        <div className="mx-auto flex w-full max-w-[1920px] items-start justify-between px-[clamp(0.75rem,2.6vw,2.75rem)]">
          {showLeftBanner ? (
            <BannerCard
              wishTop="Đất trời rạng rỡ sắc mai,"
              wishBottom="Lòng người rộng mở đón ngày vươn xa."
              footer=""
              themeClass="bg-[linear-gradient(180deg,#b51600_0%,#dd6f00_52%,#c95800_100%)]"
              poemOffset="topHigher"
              onClose={() => setShowLeftBanner(false)}
            />
          ) : (
            <span className="w-52" />
          )}

          {showRightBanner ? (
            <BannerCard
              wishTop="Mai vàng trước ngõ đơm hoa,"
              wishBottom="Tuổi xanh bền chí vượt qua tháng ngày."
              footer=""
              themeClass="bg-[linear-gradient(180deg,#a41100_0%,#d85d00_50%,#e48400_100%)]"
              poemOffset="topHigher"
              onClose={() => setShowRightBanner(false)}
            />
          ) : (
            <span className="w-52" />
          )}
        </div>
      </div>
    </aside>
  )
}

function BannerCard({ wishTop, wishBottom, footer, themeClass, poemOffset, onClose }: BannerCardProps) {
  const topWords = wishTop.trim().split(/\s+/)
  const bottomWords = wishBottom.trim().split(/\s+/)
  const topShiftClass = poemOffset === "topHigher" ? "mt-0" : "mt-[1.35em]"
  const bottomShiftClass = poemOffset === "topHigher" ? "mt-[1.35em]" : "mt-0"

  return (
    <div className={`pointer-events-auto relative w-52 overflow-hidden rounded-md border border-amber-200/35 text-white shadow-2xl ${themeClass}`}>
      <button
        onClick={onClose}
        className="absolute right-2 top-2 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white/35 bg-black/15 text-[10px] font-bold text-white/90 transition-colors hover:bg-black/30"
        aria-label="Đóng banner"
      >
        ×
      </button>

      <div className="absolute inset-0">
        {STAR_LAYOUT.map((star, index) => (
          <span
            key={index}
            className={`ny-star ny-star-${star.size}`}
            style={{ left: star.left, top: star.top, animationDelay: star.delay }}
          >
            {star.size !== "xs" ? <span className={`ny-star-diag ny-star-diag-${star.size}`} /> : null}
          </span>
        ))}

        <span className="ny-meteor left-[18%]" style={{ top: "-22%", animationDelay: "0.4s", animationDuration: "3.8s" }} />
        <span className="ny-meteor left-[67%]" style={{ top: "6%", animationDelay: "1.55s", animationDuration: "4.4s" }} />
        <span className="ny-meteor left-[36%]" style={{ top: "34%", animationDelay: "2.2s", animationDuration: "4.1s" }} />
        <span className="ny-meteor left-[82%]" style={{ top: "60%", animationDelay: "0.95s", animationDuration: "4.7s" }} />
      </div>

      <div className="absolute inset-x-3 top-3 h-px bg-white/30" />
      <div className="absolute inset-x-3 bottom-3 h-px bg-white/20" />

      <div className="relative px-6 pb-11 pt-12 text-center">
        <p className="text-base font-semibold uppercase tracking-[0.32em] text-amber-100/90">
          Chúc Mừng
        </p>
        <p className="mt-4 font-serif text-6xl font-bold leading-tight">2026</p>
        <div className="mx-auto my-5 h-px w-24 bg-white/35" />
        <div className="mx-auto flex w-fit items-start gap-6 font-serif text-[1.06rem] leading-[1.62] font-semibold italic tracking-normal text-white/95">
          <p className={`flex flex-col items-center ${topShiftClass}`}>
            {topWords.map((word, index) => (
              <span key={`top-${index}`}>{word}</span>
            ))}
          </p>
          <p className={`flex flex-col items-center ${bottomShiftClass}`}>
            {bottomWords.map((word, index) => (
              <span key={`bottom-${index}`}>{word}</span>
            ))}
          </p>
        </div>
        {footer ? <p className="mt-5 text-sm uppercase tracking-[0.2em] text-amber-100/90">{footer}</p> : null}
      </div>
    </div>
  )
}
