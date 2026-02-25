import { type ReactNode } from "react"

interface SectionWrapperProps {
  id: string
  sectionNumber: string
  title: string
  children: ReactNode
  variant?: "default" | "accent" | "dark"
}

export function SectionWrapper({
  id,
  sectionNumber,
  title,
  children,
  variant = "default",
}: SectionWrapperProps) {
  const bgClass = {
    default: "bg-background",
    accent: "bg-secondary",
    dark: "bg-primary text-primary-foreground",
  }[variant]

  return (
    <section id={id} data-reveal className={`reveal-section py-20 md:py-28 ${bgClass}`}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span
            className={`text-sm font-medium tracking-widest uppercase ${
              variant === "dark" ? "text-accent" : "text-primary"
            }`}
          >
            Phần {sectionNumber}
          </span>
          <h2
            className={`font-serif text-3xl md:text-4xl font-bold mt-2 text-balance ${
              variant === "dark" ? "text-primary-foreground" : "text-foreground"
            }`}
          >
            {title}
          </h2>
          <div
            className={`w-16 h-0.5 mt-4 ${
              variant === "dark" ? "bg-accent" : "bg-primary"
            }`}
          />
        </div>
        {children}
      </div>
    </section>
  )
}
